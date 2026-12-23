<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Product extends Model
{
    protected $fillable = ["libelle", "code", "price"];

    public function casts(): array
    {
        return [
            "price" => "integer",
        ];
    }
}
