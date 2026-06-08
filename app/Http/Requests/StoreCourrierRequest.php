<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreCourrierRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user()->hasAnyRole(['admin', 'secretariat']);
    }

    public function rules(): array
    {
        return [
            'objet'         => 'required|string|max:255',
            'type'          => 'required|in:demande_partenariat,demande_convention,invitation,information,autre,rendez_vous',
            'date_courrier' => 'required|date',
            'expediteur'    => 'required|string|max:255',
            'destinataire'  => 'required|string|max:255',
            'observations'  => 'nullable|string',
            'piece_jointe'  => 'nullable|required_if:type,demande_convention|file|mimes:pdf|max:10240',
        ];
    }

    public function messages(): array
    {
        return [
            'objet.required'         => "L'objet du courrier est obligatoire.",
            'type.required'          => 'Le type de courrier est obligatoire.',
            'type.in'                => 'Le type sélectionné est invalide.',
            'date_courrier.required' => 'La date du courrier est obligatoire.',
            'expediteur.required'    => "L'expéditeur est obligatoire.",
            'destinataire.required'  => 'Le destinataire est obligatoire.',
            'piece_jointe.required_if' => 'Une pièce jointe PDF est obligatoire pour une demande de convention.',
            'piece_jointe.mimes'     => 'La pièce jointe doit être un fichier PDF.',
            'piece_jointe.max'       => 'La pièce jointe ne doit pas dépasser 10 Mo.',
        ];
    }
}
