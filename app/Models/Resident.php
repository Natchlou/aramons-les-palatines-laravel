<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Resident extends Model
{
    protected $fillable = [
        "prefix",
        "firstname",
        "lastname",
        "building",
        "room",
    ];

    protected function casts(): array
    {
        return [
            "created_at" => "datetime:Y-m-d",
            "updated_at" => "datetime:Y-m-d",
            "deleted_at" => "datetime:Y-m-d",
        ];
    }

    public function events(): HasMany
    {
        return $this->hasMany(Event::class, "resident_id");
    }
}
