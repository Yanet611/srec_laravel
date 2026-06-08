<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        DB::statement("ALTER TABLE courriers MODIFY COLUMN statut ENUM('soumis', 'recu', 'pris_en_charge', 'rdv_planifie', 'entretien_realise', 'soumis_directrice', 'examine_directrice', 'soumis_recteur', 'analyse_recteur', 'valide', 'rejete', 'archive') DEFAULT 'soumis'");
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        DB::statement("ALTER TABLE courriers MODIFY COLUMN statut ENUM('soumis', 'recu', 'pris_en_charge', 'rdv_planifie', 'entretien_realise', 'soumis_directrice', 'examine_directrice', 'soumis_recteur', 'valide', 'rejete', 'archive') DEFAULT 'soumis'");
    }
};
