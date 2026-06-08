<?php

namespace App\Services;

use App\Models\Courrier;
use App\Models\Historique;
use App\Models\NotificationSrec;
use App\Models\User;
use Carbon\Carbon;

class CourrierWorkflowService
{
    /**
     * Effectue une transition de statut sur un courrier.
     * Enregistre l'historique et envoie les notifications appropriées.
     */
    public function changerStatut(
        Courrier $courrier,
        string $nouveauStatut,
        ?string $commentaire = null
    ): array {
        $ancienStatut = $courrier->statut;

        $data = ['statut' => $nouveauStatut];

        // Prise en charge → enregistrer qui
        if ($nouveauStatut === 'examine_directrice') {
            $data['pris_en_charge_par'] = auth()->id();
        }

        // Rejet → archivage automatique
        if ($nouveauStatut === 'rejete') {
            $data['archive']        = true;
            $data['date_archivage'] = now();
        }

        $courrier->update($data);

        Historique::enregistrer(
            $courrier, 'statut_change',
            $ancienStatut, $nouveauStatut,
            $commentaire
        );

        $this->envoyerNotification($courrier, $ancienStatut, $nouveauStatut, $commentaire);

        return [
            'ancien'   => $ancienStatut,
            'nouveau'  => $nouveauStatut,
            'message'  => $this->messageTransition($nouveauStatut),
        ];
    }

    /**
     * Archive manuellement un courrier.
     */
    public function archiver(Courrier $courrier): void
    {
        $ancienStatut = $courrier->statut;

        $courrier->update([
            'archive'        => true,
            'statut'         => 'archive',
            'date_archivage' => now(),
        ]);

        Historique::enregistrer($courrier, 'archived', $ancienStatut, 'archive', 'Archivé manuellement');

        // Notifier le secrétariat
        foreach (User::role('secretariat')->get() as $sec) {
            NotificationSrec::envoyer(
                $sec->id,
                "Courrier {$courrier->numero} — Classé/Archivé",
                "Le dossier « {$courrier->objet} » a été clôturé/archivé par la Directrice.",
                'info', 'haute', $courrier
            );
        }
    }

    // ─── Notifications par transition ────────────────────────────────────────

    private function envoyerNotification(
        Courrier $courrier,
        string $ancien,
        string $nouveau,
        ?string $commentaire = null
    ): void {
        $titre = "Courrier {$courrier->numero}";

        switch ($nouveau) {
            case 'examine_directrice':
                // Pas de notification externe
                break;

            case 'rdv_planifie':
                $rdv     = $courrier->rendezVous()->latest()->first();
                $dateRdv = $rdv?->date_heure
                    ? Carbon::parse($rdv->date_heure)->format('d/m/Y à H\hi')
                    : 'date à préciser';
                $lieu = $rdv?->lieu ? " — Lieu : {$rdv->lieu}" : '';

                foreach (User::role('secretariat')->get() as $sec) {
                    NotificationSrec::envoyer(
                        $sec->id,
                        "{$titre} — Rendez-vous planifié",
                        "La Directrice a planifié un rendez-vous pour le courrier « {$courrier->objet} ».\n- Date : {$dateRdv}{$lieu}\n\nUne convocation doit être envoyée au partenaire ({$courrier->expediteur}).",
                        'action_requise', 'haute', $courrier
                    );
                }
                break;

            case 'entretien_realise':
                foreach (User::role('secretariat')->get() as $sec) {
                    NotificationSrec::envoyer(
                        $sec->id,
                        "{$titre} — Rapport de RDV soumis",
                        "La Directrice a soumis le rapport de l'entretien concernant « {$courrier->objet} ». Le dossier sera prochainement transmis au Recteur.",
                        'info', 'normale', $courrier
                    );
                }
                break;

            case 'soumis_recteur':
                $recteur = User::role('recteur')->first();
                if ($recteur) {
                    NotificationSrec::envoyer(
                        $recteur->id,
                        "{$titre} — Décision requise",
                        "La Directrice vous soumet le dossier « {$courrier->objet} » pour décision finale (validation ou rejet).",
                        'action_requise', 'urgente', $courrier
                    );
                }
                break;

            case 'valide':
            case 'rejete':
                $label = $nouveau === 'valide' ? 'Validé' : 'Rejeté';
                $msg   = $nouveau === 'valide'
                    ? "Le Recteur a validé le dossier « {$courrier->objet} »."
                    : "Le Recteur a rejeté le dossier « {$courrier->objet} ». Le courrier a été archivé automatiquement."
                      . ($commentaire ? "\nMotif : {$commentaire}" : '');

                $directrice = User::role('directrice')->first();
                if ($directrice) {
                    $msgDirectrice = $msg;
                    if ($nouveau === 'valide' && $courrier->type === 'demande_partenariat') {
                        $msgDirectrice .= "\n\nAction requise : Veuillez procéder à la création du profil Partenaire et/ou générer le brouillon de convention dans le dossier du courrier.";
                    }
                    NotificationSrec::envoyer(
                        $directrice->id,
                        "{$titre} — {$label}",
                        $msgDirectrice,
                        $nouveau === 'valide' ? 'succes' : 'alerte',
                        $nouveau === 'valide' ? 'normale' : 'haute',
                        $courrier
                    );
                }

                foreach (User::role('secretariat')->get() as $sec) {
                    NotificationSrec::envoyer(
                        $sec->id,
                        "{$titre} — {$label}",
                        $msg,
                        $nouveau === 'valide' ? 'succes' : 'info',
                        'haute',
                        $courrier
                    );
                }
                break;
        }
    }

    // ─── Message de confirmation ──────────────────────────────────────────────

    private function messageTransition(string $statut): string
    {
        return match ($statut) {
            'examine_directrice' => 'Courrier pris en charge.',
            'rdv_planifie'       => 'Statut mis à jour.',
            'entretien_realise'  => 'Rapport soumis. Vous pouvez maintenant transmettre au Recteur.',
            'soumis_recteur'     => 'Courrier soumis au Recteur pour décision.',
            'valide'             => 'Courrier validé par le Recteur.',
            'rejete'             => 'Courrier rejeté et archivé automatiquement.',
            default              => 'Statut mis à jour.',
        };
    }
}
