<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create("events", function (Blueprint $table) {
            $table->id();

            // Agent responsable de l'intervention
            $table
                ->foreignId("cleaner_id")
                ->constrained("cleaners")
                ->cascadeOnDelete();

            // Résident concerné (facultatif)
            $table
                ->foreignId("resident_id")
                ->nullable()
                ->constrained("residents")
                ->nullOnDelete();

            // Informations générales
            $table->string("title");
            $table->text("description")->nullable();

            // Type d'intervention
            $table->string("type", 50);

            // Planification
            $table->dateTime("start_at");
            $table->dateTime("end_at");
            $table->boolean("all_day")->default(false);

            // Localisation
            $table->string("location")->nullable();

            // État de l'intervention
            $table->string("status", 30)->default("planned");

            // Index pour les recherches du calendrier
            $table->index(["agent_id", "start_at"]);
            $table->index(["resident_id", "start_at"]);
            $table->index(["type", "status"]);

            $table->softDeletes();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists("events");
    }
};
