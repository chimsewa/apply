<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use App\Models\Schedule;
use App\Models\Applicant;


class Room extends Model
{
    use HasFactory;

    protected $fillable = ['room_name', 'building', 'room_type'];

    // Add relationship for schedules if you use it
    public function schedules()
    {
        return $this->hasMany(Schedule::class); // or appropriate relation
    }

      
}
