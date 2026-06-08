<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class ChangerStatutCourrierRequest extends FormRequest
{
    public function authorize(): bool
    {
        $courrier = $this->route('courrier');
        $nouveauStatut = $this->input('statut');
        return $this->user()->can('changerStatut', [$courrier, $nouveauStatut]);
    }

    public function rules(): array
    {
        return [
            'statut'      => 'required|string|in:examine_directrice,rdv_planifie,entretien_realise,soumis_recteur,analyse_recteur,valide,rejete',
            'commentaire' => 'nullable|string|max:1000',
        ];
    }

    public function messages(): array
    {
        return [
            'statut.required' => 'Le nouveau statut est obligatoire.',
            'statut.in'       => 'La transition de statut demandée est invalide.',
            'commentaire.max' => 'Le commentaire ne peut pas dépasser 1000 caractères.',
        ];
    }
}
