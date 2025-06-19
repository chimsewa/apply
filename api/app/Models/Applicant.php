<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Laravel\Sanctum\HasApiTokens; // <-- ADD THIS LINE
use App\Models\Group;

class Applicant extends Model
{
    use HasApiTokens, HasFactory;

    protected $fillable = [
        'title',
        'firstname',
        'middlename',
        'lastname',
        'email',
        'phone',
        'dob',
        'password',
        'role',
        'group_id',
    ];

    public function group()
    {
        return $this->belongsTo(Group::class);
    }
}
