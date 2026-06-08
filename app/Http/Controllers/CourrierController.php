<?php

namespace App\Http\Controllers;

use App\Http\Requests\ChangerStatutCourrierRequest;
use App\Http\Requests\StoreCourrierRequest;
use App\Http\Requests\UpdateCourrierRequest;
use App\Models\Courrier;
use App\Models\Historique;
use App\Models\NotificationSrec;
use App\Models\Partenaire;
use App\Models\User;
use App\Services\CourrierWorkflowService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Http\Response;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response as InertiaResponse;

class CourrierController extends Controller
{
    public function __construct(
        private readonly CourrierWorkflowService $workflow
    ) {}

    // ─── Index ───────────────────────────────────────────────────────────────

    public function index(Request $request): InertiaResponse
    {
        $this->authorize('viewAny', Courrier::class);

        $user         = auth()->user();
        $isRecteur    = $user->hasRole('recteur');

        $query = Courrier::with('soumisParUser', 'prisEnChargeParUser')
            ->when($isRecteur, fn($q) => $q->whereIn('statut', ['soumis_recteur', 'analyse_recteur', 'valide', 'rejete', 'archive']))
            ->when($request->filled('statut'),  fn($q) => $q->where('statut', $request->statut))
            ->when($request->filled('type'),    fn($q) => $q->where('type', $request->type))
            ->when($request->filled('search'),  fn($q) => $q->where(function ($sq) use ($request) {
                $sq->where('numero', 'like', '%' . $request->search . '%')
                   ->orWhere('objet', 'like', '%' . $request->search . '%')
                   ->orWhere('expediteur', 'like', '%' . $request->search . '%');
            }))
            ->when(
                $request->filled('archive'),
                fn($q) => $q->where('archive', $request->archive === 'true'),
                fn($q) => $q->where('archive', false)
            )
            ->latest();

        return Inertia::render('Courriers/Index', [
            'courriers' => $query->paginate(15)->withQueryString(),
            'filtres'   => $request->only(['statut', 'type', 'search', 'archive']),
        ]);
    }

    // ─── Create ──────────────────────────────────────────────────────────────

    public function create(): InertiaResponse
    {
        $this->authorize('create', Courrier::class);

        return Inertia::render('Courriers/Create');
    }

    // ─── Store ───────────────────────────────────────────────────────────────

    public function store(StoreCourrierRequest $request): RedirectResponse
    {
        $validated = $request->validated();

        $validated['soumis_par'] = auth()->id();
        $validated['numero']     = Courrier::genererNumero();
        $validated['statut']     = 'soumis_directrice';

        if ($request->hasFile('piece_jointe')) {
            $validated['piece_jointe'] = $request->file('piece_jointe')
                ->store('courriers', 'public');
        }

        $courrier = Courrier::create($validated);
        Historique::enregistrer($courrier, 'created', null, 'soumis_directrice', 'Courrier créé et soumis à la Directrice');

        // Notifier la Directrice
        $directrice = User::role('directrice')->first();
        if ($directrice) {
            NotificationSrec::envoyer(
                $directrice->id,
                "Nouveau courrier — {$courrier->numero}",
                "Un nouveau courrier a été enregistré par le secrétariat : « {$courrier->objet} » (de {$courrier->expediteur}). Votre prise en charge est attendue.",
                'action_requise', 'haute', $courrier
            );
        }

        return redirect()->route('courriers.show', $courrier)
            ->with('success', "Courrier {$courrier->numero} créé et soumis à la Directrice.");
    }

    // ─── Show ────────────────────────────────────────────────────────────────

    public function show(Courrier $courrier): InertiaResponse
    {
        $this->authorize('view', $courrier);

        $courrier->load('soumisParUser', 'prisEnChargeParUser', 'partenaires', 'conventions', 'rendezVous.rapport');

        $historique = $courrier->historiques()
            ->with('user')
            ->oldest('created_at')
            ->get()
            ->map(fn($h) => [
                'id'            => $h->id,
                'action'        => $h->action,
                'ancien_statut' => $h->ancien_statut,
                'nouveau_statut'=> $h->nouveau_statut,
                'commentaire'   => $h->commentaire,
                'user'          => $h->user?->name ?? 'Système',
                'date'          => $h->created_at->format('d/m/Y H:i'),
            ]);

        // Recherche d'un partenaire potentiel pour la transformation intelligente
        $partenairePotentiel = null;
        if ($courrier->statut === 'valide' && $courrier->partenaires->isEmpty()) {
            $motsCles = explode(' ', $courrier->expediteur);
            $premierMot = collect($motsCles)->filter(fn($m) => strlen($m) > 3)->first() ?? $courrier->expediteur;
            $partenairePotentiel = Partenaire::where('nom', 'like', '%' . $premierMot . '%')->first();
        }

        $dernierRdv = $courrier->rendezVous->last();

        return Inertia::render('Courriers/Show', [
            'courrier'             => $courrier,
            'historique'           => $historique,
            'partenaire_potentiel' => $partenairePotentiel,
            'dernier_rdv'          => $dernierRdv,
        ]);
    }

    // ─── Edit ────────────────────────────────────────────────────────────────

    public function edit(Courrier $courrier): InertiaResponse
    {
        $this->authorize('update', $courrier);

        return Inertia::render('Courriers/Edit', ['courrier' => $courrier]);
    }

    // ─── Update ──────────────────────────────────────────────────────────────

    public function update(UpdateCourrierRequest $request, Courrier $courrier): RedirectResponse
    {
        $courrier->update($request->validated());
        Historique::enregistrer($courrier, 'updated', null, null, 'Courrier modifié');

        return redirect()->route('courriers.show', $courrier)
            ->with('success', 'Courrier mis à jour.');
    }

    // ─── Changer statut ──────────────────────────────────────────────────────

    public function changerStatut(ChangerStatutCourrierRequest $request, Courrier $courrier): RedirectResponse
    {
        $result = $this->workflow->changerStatut(
            $courrier,
            $request->statut,
            $request->commentaire
        );

        // Après validation d'une demande de partenariat → rediriger vers création du partenaire
        if ($request->statut === 'valide'
            && $courrier->type === 'demande_partenariat'
            && $courrier->partenaires()->count() === 0
            && auth()->user()->hasAnyRole(['admin', 'directrice'])
        ) {
            return redirect()
                ->route('partenaires.create', [
                    'source_courrier_id' => $courrier->id,
                    'nom_predefini'      => $courrier->expediteur,
                ])
                ->with('success', $result['message'] . ' Créez maintenant le profil du partenaire.');
        }

        return back()->with('success', $result['message']);
    }

    // ─── Archiver ────────────────────────────────────────────────────────────

    public function archiver(Courrier $courrier): RedirectResponse
    {
        $this->authorize('archiver', $courrier);

        $this->workflow->archiver($courrier);

        return back()->with('success', "Courrier {$courrier->numero} archivé.");
    }

    // ─── Export CSV ──────────────────────────────────────────────────────────

    public function exportCsv(Request $request): Response
    {
        $this->authorize('viewAny', Courrier::class);

        $user      = auth()->user();
        $isRecteur = $user->hasRole('recteur');

        $courriers = Courrier::with('soumisParUser')
            ->when($isRecteur, fn($q) => $q->whereIn('statut', ['soumis_recteur', 'analyse_recteur', 'valide', 'rejete', 'archive']))
            ->when($request->filled('statut'), fn($q) => $q->where('statut', $request->statut))
            ->when($request->filled('type'),   fn($q) => $q->where('type', $request->type))
            ->when($request->filled('search'), fn($q) => $q->where(function ($sq) use ($request) {
                $sq->where('numero', 'like', '%' . $request->search . '%')
                   ->orWhere('objet', 'like', '%' . $request->search . '%')
                   ->orWhere('expediteur', 'like', '%' . $request->search . '%');
            }))
            ->where('archive', $request->boolean('archive', false))
            ->latest()
            ->get();

        $typesLabels = [
            'demande_partenariat' => 'Demande partenariat',
            'demande_convention'  => 'Demande convention',
            'invitation'          => 'Invitation',
            'information'         => 'Information',
            'rendez_vous'         => 'Rendez-vous',
            'autre'               => 'Autre',
        ];

        $csv  = "\xEF\xBB\xBF"; // BOM UTF-8 pour Excel
        $csv .= implode(';', ['Numéro', 'Objet', 'Type', 'Date courrier', 'Expéditeur', 'Destinataire', 'Statut', 'Soumis par', 'Date création']) . "\n";

        foreach ($courriers as $c) {
            $csv .= implode(';', [
                $c->numero,
                '"' . str_replace('"', '""', $c->objet) . '"',
                $typesLabels[$c->type] ?? $c->type,
                $c->date_courrier?->format('d/m/Y') ?? '',
                '"' . str_replace('"', '""', $c->expediteur) . '"',
                '"' . str_replace('"', '""', $c->destinataire) . '"',
                $c->statut_label,
                $c->soumisParUser?->name ?? '',
                $c->created_at->format('d/m/Y H:i'),
            ]) . "\n";
        }

        $filename = 'courriers_srec_' . now()->format('Ymd_His') . '.csv';

        return response($csv, 200, [
            'Content-Type'        => 'text/csv; charset=UTF-8',
            'Content-Disposition' => "attachment; filename=\"{$filename}\"",
        ]);
    }
}
