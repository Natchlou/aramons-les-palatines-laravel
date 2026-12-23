<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Event extends Model
{
    protected $fillable = [
        "cleaner_id",
        "resident_id",
        "title",
        "description",
        "type",
        "start_at",
        "end_at",
        "all_day",
        "location",
        "status",
    ];

    protected function casts(): array
    {
        return [
            "start_at" => "datetime",
            "end_at" => "datetime",
            "all_day" => "boolean",
        ];
    }

    public function resident(): BelongsTo
    {
        return $this->belongsTo(Resident::class, "resident_id");
    }

    public function cleaner(): BelongsTo
    {
        return $this->belongsTo(Cleaner::class, "cleaner_id");
    }
}
