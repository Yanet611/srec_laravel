<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class NotificationResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id'       => $this->id,
            'titre'    => $this->titre,
            'message'  => $this->message,
            'type'     => $this->type,
            'priorite' => $this->priorite,
            'lue'      => $this->lue,
            'lue_le'   => $this->lue_le?->format('d/m/Y H:i'),
            'date'     => $this->created_at?->format('d/m/Y H:i'),
            'date_raw' => $this->created_at?->toISOString(),
            'lien'     => $this->entite_type && $this->entite_id
                ? $this->resoudreLien()
                : null,
        ];
    }

    private function resoudreLien(): ?string
    {
        return match (true) {
            str_ends_with($this->entite_type, 'Courrier')    => route('courriers.show', $this->entite_id),
            str_ends_with($this->entite_type, 'Convention')  => route('conventions.show', $this->entite_id),
            str_ends_with($this->entite_type, 'Partenaire')  => route('partenaires.show', $this->entite_id),
            default => null,
        };
    }
}
