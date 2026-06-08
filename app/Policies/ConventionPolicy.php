<?php

namespace App\Policies;

use App\Models\Convention;
use App\Models\User;

class ConventionPolicy
{
    // ─── Liste ───────────────────────────────────────────────────────────────

    public function viewAny(User $user): bool
    {
        return $user->hasAnyRole(['admin', 'directrice', 'recteur', 'secretariat']);
    }

    // ─── Consultation ────────────────────────────────────────────────────────

    public function view(User $user, Convention $convention): bool
    {
        // Le Recteur voit seulement les conventions qui lui sont soumises ou plus avancées
        if ($user->hasRole('recteur')) {
            return in_array($convention->statut, [
                'soumise_recteur', 'approuvee', 'rejetee', 'signee', 'expiree', 'archive',
            ]);
        }

        return $user->hasAnyRole(['admin', 'directrice', 'secretariat']);
    }

    // ─── Création / Modification ──────────────────────────────────────────────

    public function create(User $user): bool
    {
        return $user->hasAnyRole(['admin', 'directrice']);
    }

    public function update(User $user, Convention $convention): bool
    {
        // Impossible de modifier une convention signée ou archivée
        if (in_array($convention->statut, ['signee', 'archive', 'expiree'])) {
            return false;
        }

        return $user->hasAnyRole(['admin', 'directrice']);
    }

    // ─── Changement de statut ────────────────────────────────────────────────

    public function changerStatut(User $user, Convention $convention, string $nouveauStatut): bool
    {
        $transitions = [
            'directrice' => [
                'soumise_directrice', 'soumise_recteur', 'revision', 'archive', 'expiree', 'annulee',
            ],
            'recteur' => [
                'approuvee', 'rejetee', 'revision',
            ],
            'admin' => [
                'soumise_directrice', 'soumise_recteur', 'approuvee',
                'rejetee', 'revision', 'archive', 'expiree', 'annulee',
            ],
        ];

        foreach ($user->getRoleNames() as $role) {
            if (isset($transitions[$role]) && in_array($nouveauStatut, $transitions[$role])) {
                return true;
            }
        }

        return false;
    }

    // ─── Signature électronique ───────────────────────────────────────────────

    public function signer(User $user, Convention $convention): bool
    {
        // Seul le Recteur ou l'admin peut signer, et seulement si la convention est approuvée
        return $user->hasAnyRole(['admin', 'recteur'])
            && $convention->statut === 'approuvee';
    }

    // ─── Suppression ─────────────────────────────────────────────────────────

    public function delete(User $user, Convention $convention): bool
    {
        return $user->hasRole('admin');
    }
}
