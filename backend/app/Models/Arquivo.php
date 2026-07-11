<?php

namespace App\Models;
use Illuminate\Database\Eloquent\Model;

class Arquivo extends Model {
     protected $fillable = [
        'nome',
        'tipo',
        'conteudo',
        'id_pai',
    ];

}
