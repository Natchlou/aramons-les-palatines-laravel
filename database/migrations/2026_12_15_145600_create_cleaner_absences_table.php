<?php

use App\Enums\CleanerAbsenceEnum;
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create("cleaner_absences", function (Blueprint $table) {
            $table->id();

            $table
                ->foreignId("cleaner_id")
                ->constrained("cleaners")
                ->cascadeOnDelete();

            $table->enum("type", CleanerAbsenceEnum::cases());
            $table->text("motif")->nullable();
            $table->date("start_at");
            $table->date("end_at");

            $table->softDeletes();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists("cleaner_absences");
    }
};
