<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class UpdateCourrierRequest extends FormRequest
{
    public function authorize(): bool
    {
        $courrier = $this->route('courrier');
        return $this->user()->can('update', $courrier);
    }

    public function rules(): array
    {
        return [
            'objet'        => 'required|string|max:255',
            'expediteur'   => 'required|string|max:255',
            'destinataire' => 'required|string|max:255',
            'observations' => 'nullable|string',
        ];
    }

    public function messages(): array
    {
        return [
            'objet.required'        => "L'objet du courrier est obligatoire.",
            'expediteur.required'   => "L'expéditeur est obligatoire.",
            'destinataire.required' => 'Le destinataire est obligatoire.',
        ];
    }
}
