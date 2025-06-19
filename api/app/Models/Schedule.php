<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Schedule extends Model
{
    use HasFactory;

    protected $fillable = [
        'applicant_id',
        'room_id',
        'date',
        'start_time',
        'end_time',
    ];

    public function applicant()
    {
        return $this->belongsTo(Applicant::class);
    }

    public function room()
    {
        return $this->belongsTo(Room::class);
    }
}
