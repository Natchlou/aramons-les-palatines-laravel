<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Cleaner extends Model
{
    protected $fillable = ["name"];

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
        return $this->hasMany(Event::class);
    }

    public function absences(): HasMany
    {
        return $this->hasMany(CleanerAbsence::class);
    }
}
