<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class AssignedRoom extends Model
{
    protected $fillable = ['name', 'building', 'schedule', 'status'];
}
