<?php

namespace App\Console\Commands;

use App\Models\Convention;
use App\Models\NotificationSrec;
use App\Models\User;
use Illuminate\Console\Command;

class AlerterConventionsExpirant extends Command
{
    protected $signature   = 'srec:alerter-conventions-expirant';
    protected $description = 'Envoie des notifications pour les conventions signées qui expirent bientôt (30, 15 et 7 jours).';

    /** Seuils en jours pour lesquels une alerte est envoyée */
    private array $seuils = [30, 15, 7];

    public function handle(): int
    {
        $envoyees = 0;

        foreach ($this->seuils as $jours) {
            $date = today()->addDays($jours);

            $conventions = Convention::where('statut', 'signee')
                ->whereNotNull('date_fin')
                ->whereDate('date_fin', $date)
                ->with('partenaire')
                ->get();

            foreach ($conventions as $convention) {
                $this->alerterParRole($convention, $jours);
                $envoyees++;
                $this->line("  📅 {$convention->reference} — expire dans {$jours} jours");
            }
        }

        $this->info("✅ {$envoyees} convention(s) traitée(s).");

        return self::SUCCESS;
    }

    private function alerterParRole(Convention $convention, int $jours): void
    {
        $partenaire = $convention->partenaire?->nom ?? 'Partenaire inconnu';
        $dateStr    = $convention->date_fin->format('d/m/Y');

        $priorite = match (true) {
            $jours <= 7  => 'urgente',
            $jours <= 15 => 'haute',
            default      => 'normale',
        };

        $titre   = "Convention {$convention->reference} — Expiration dans {$jours} j";
        $message = "La convention « {$convention->intitule} » avec {$partenaire} "
            . "expire le {$dateStr} (dans {$jours} jours).\n"
            . ($convention->reconductible
                ? "⟳ Cette convention est reconductible. Pensez à engager le processus de renouvellement."
                : "⚠️ Cette convention n'est pas reconductible. Vérifiez si un renouvellement est souhaité.");

        // Notifier Directrice et Secrétariat
        foreach (['directrice', 'secretariat'] as $role) {
            foreach (User::role($role)->get() as $user) {
                // Éviter les doublons : ne pas envoyer si une notif identique existe déjà aujourd'hui
                $dejaEnvoyee = NotificationSrec::where('destinataire_id', $user->id)
                    ->where('entite_type', Convention::class)
                    ->where('entite_id', $convention->id)
                    ->whereDate('created_at', today())
                    ->where('titre', 'like', "%Expiration dans {$jours}%")
                    ->exists();

                if (!$dejaEnvoyee) {
                    NotificationSrec::create([
                        'destinataire_id' => $user->id,
                        'emetteur_id'     => null, // notification système
                        'entite_type'     => Convention::class,
                        'entite_id'       => $convention->id,
                        'titre'           => $titre,
                        'message'         => $message,
                        'type'            => $jours <= 7 ? 'alerte' : 'action_requise',
                        'priorite'        => $priorite,
                        'created_at'      => now(),
                    ]);
                }
            }
        }
    }
}
