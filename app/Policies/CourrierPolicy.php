<?php

namespace App\Policies;

use App\Models\Courrier;
use App\Models\User;

class CourrierPolicy
{
    // ─── Liste ───────────────────────────────────────────────────────────────

    public function viewAny(User $user): bool
    {
        return $user->hasAnyRole(['admin', 'directrice', 'recteur', 'secretariat']);
    }

    // ─── Consultation ────────────────────────────────────────────────────────

    public function view(User $user, Courrier $courrier): bool
    {
        // Le Recteur ne voit que les courriers qui lui ont été soumis
        if ($user->hasRole('recteur')) {
            return in_array($courrier->statut, [
                'soumis_recteur', 'analyse_recteur', 'valide', 'rejete', 'archive',
            ]);
        }

        return $user->hasAnyRole(['admin', 'directrice', 'secretariat']);
    }

    // ─── Création ────────────────────────────────────────────────────────────

    public function create(User $user): bool
    {
        return $user->hasAnyRole(['admin', 'secretariat']);
    }

    // ─── Modification ────────────────────────────────────────────────────────

    public function update(User $user, Courrier $courrier): bool
    {
        // Impossible de modifier un courrier archivé ou rejeté
        if (in_array($courrier->statut, ['archive', 'rejete'])) {
            return false;
        }

        return $user->hasAnyRole(['admin', 'secretariat']);
    }

    // ─── Changement de statut ────────────────────────────────────────────────

    public function changerStatut(User $user, Courrier $courrier, string $nouveauStatut): bool
    {
        // Les transitions autorisées par rôle
        $transitions = [
            'directrice' => [
                'examine_directrice', 'rdv_planifie', 'entretien_realise',
                'soumis_recteur', 'rejete',
            ],
            'recteur' => [
                'analyse_recteur', 'valide', 'rejete',
            ],
            'secretariat' => [
                // Le secrétariat ne change pas de statut directement
            ],
            'admin' => [
                'examine_directrice', 'rdv_planifie', 'entretien_realise',
                'soumis_recteur', 'analyse_recteur', 'valide', 'rejete',
            ],
        ];

        foreach ($user->getRoleNames() as $role) {
            if (isset($transitions[$role]) && in_array($nouveauStatut, $transitions[$role])) {
                return true;
            }
        }

        return false;
    }

    // ─── Archivage ───────────────────────────────────────────────────────────

    public function archiver(User $user, Courrier $courrier): bool
    {
        return $user->hasAnyRole(['admin', 'directrice']);
    }

    // ─── Suppression ─────────────────────────────────────────────────────────

    public function delete(User $user, Courrier $courrier): bool
    {
        return $user->hasRole('admin');
    }
}
