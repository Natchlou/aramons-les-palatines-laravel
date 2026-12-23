<?php

namespace App\Models;

use App\Enums\CleanerAbsenceEnum;
use Illuminate\Database\Eloquent\Model;

class CleanerAbsence extends Model
{

    protected $fillable = [
        "motif",
        "type",
        "start_at",
        "end_at",
        "cleaner_id"
    ];

    public function casts() {
        return [
            "type" => CleanerAbsenceEnum::class,
            "start_at" => "datetime:Y-m-d",
            "end_at" => "datetime:Y-m-d",
            "created_at" => "datetime:Y-m-d",
            "updated_at" => "datetime:Y-m-d",
            "deleted_at" => "datetime:Y-m-d",
        ];
    }

}
