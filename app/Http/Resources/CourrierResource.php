<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class CourrierResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id'                  => $this->id,
            'numero'              => $this->numero,
            'objet'               => $this->objet,
            'type'                => $this->type,
            'date_courrier'       => $this->date_courrier?->format('d/m/Y'),
            'expediteur'          => $this->expediteur,
            'destinataire'        => $this->destinataire,
            'statut'              => $this->statut,
            'statut_label'        => $this->statut_label,
            'statut_color'        => $this->statut_color,
            'observations'        => $this->observations,
            'archive'             => $this->archive,
            'piece_jointe'        => $this->piece_jointe,
            'soumis_par_user'     => $this->whenLoaded('soumisParUser', fn() => [
                'id'   => $this->soumisParUser->id,
                'name' => $this->soumisParUser->name,
            ]),
            'pris_en_charge_par_user' => $this->whenLoaded('prisEnChargeParUser', fn() => [
                'id'   => $this->prisEnChargeParUser?->id,
                'name' => $this->prisEnChargeParUser?->name,
            ]),
            'created_at'         => $this->created_at?->format('d/m/Y H:i'),
            'created_at_humans'  => $this->created_at?->diffForHumans(),
            'updated_at'         => $this->updated_at?->format('d/m/Y H:i'),
        ];
    }
}
