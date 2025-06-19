<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Attendance extends Model
{
    protected $fillable = ['cleaner_id', 'room_id', 'date', 'status']; // customize fields as needed

    public function cleaner()
    {
        return $this->belongsTo(Applicant::class, 'cleaner_id');
    }

    public function room()
    {
        return $this->belongsTo(Room::class, 'room_id');
    }
}
