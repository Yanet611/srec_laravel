<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class ConventionResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id'           => $this->id,
            'reference'    => $this->reference,
            'intitule'     => $this->intitule,
            'type'         => $this->type,
            'statut'       => $this->statut,
            'statut_label' => $this->statut_label,
            'statut_color' => $this->statut_color,
            'date_debut'   => $this->date_debut?->format('d/m/Y'),
            'date_fin'     => $this->date_fin?->format('d/m/Y'),
            'reconductible'=> $this->reconductible,
            'est_expire'   => $this->est_expire,
            'archive'      => $this->archive,
            'description'  => $this->description,
            'motif_rejet'  => $this->motif_rejet,
            'partenaire'   => $this->whenLoaded('partenaire', fn() => [
                'id'    => $this->partenaire->id,
                'nom'   => $this->partenaire->nom,
                'sigle' => $this->partenaire->sigle,
                'pays'  => $this->partenaire->pays,
            ]),
            'creee_par'    => $this->whenLoaded('creeePar', fn() => [
                'id'   => $this->creeePar?->id,
                'name' => $this->creeePar?->name,
            ]),
            'soumise_par'  => $this->whenLoaded('soumisePar', fn() => [
                'id'   => $this->soumisePar?->id,
                'name' => $this->soumisePar?->name,
            ]),
            'signature_token'             => $this->signature_token,
            'date_signature_electronique' => $this->date_signature_electronique?->format('d/m/Y H:i'),
            'created_at'                  => $this->created_at?->format('d/m/Y H:i'),
            'created_at_humans'           => $this->created_at?->diffForHumans(),
        ];
    }
}
