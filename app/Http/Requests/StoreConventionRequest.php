<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreConventionRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user()->hasAnyRole(['admin', 'directrice']);
    }

    public function rules(): array
    {
        return [
            'partenaire_id' => 'required|exists:partenaires,id',
            'courrier_id'   => 'nullable|exists:courriers,id',
            'intitule'      => 'required|string|max:255',
            'type'          => 'required|in:accord_cadre,memorandum,accord_specifique,protocole,autre',
            'date_debut'    => 'nullable|date',
            'date_fin'      => 'nullable|date|after:date_debut',
            'reconductible' => 'boolean',
            'description'   => 'nullable|string',
            'document_pdf'  => 'nullable|file|mimes:pdf|max:20480',
        ];
    }

    public function messages(): array
    {
        return [
            'partenaire_id.required' => 'Le partenaire est obligatoire.',
            'partenaire_id.exists'   => 'Le partenaire sélectionné est invalide.',
            'intitule.required'      => "L'intitulé de la convention est obligatoire.",
            'type.required'          => 'Le type de convention est obligatoire.',
            'type.in'                => 'Le type sélectionné est invalide.',
            'date_fin.after'         => 'La date de fin doit être postérieure à la date de début.',
            'document_pdf.mimes'     => 'Le document doit être un fichier PDF.',
            'document_pdf.max'       => 'Le document ne doit pas dépasser 20 Mo.',
        ];
    }
}
