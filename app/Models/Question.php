<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Question extends Model
{
    use HasFactory;

    /**
     * The attributes that are mass assignable.
     *
     * @var array<int, string>
     */
    protected $fillable = [
        'content',
        'choices',
        'correct_answer',
    ];

    /**
     * Cast attributes to specific data types.
     *
     * @var array
     */
    protected $casts = [
        'choices' => 'array', // Cast choices to an array
    ];
}
