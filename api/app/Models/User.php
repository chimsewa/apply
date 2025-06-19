<?php

namespace App\Models;

use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Support\Facades\Hash;

class User extends Authenticatable
{
    use HasFactory, Notifiable;

        protected $fillable = [
            'firstname',
            'middlename',
            'lastname',
            'email',
            'phone',
            'dob',
            'title',
            'password',
            'role',
        ];



    // Automatically hash password
    public function setPasswordAttribute($value)
    {
        $this->attributes['password'] = Hash::needsRehash($value) ? Hash::make($value) : $value;
    }

    // Accessor: get full name easily
    public function getFullNameAttribute()
    {
        return trim($this->firstname . ' ' . ($this->middlename ? $this->middlename . ' ' : '') . $this->lastname);
    }

    // Relationships
    public function assignedTasks()
    {
        return $this->hasMany(AssignedTask::class);
    }

    public function group()
    {
        return $this->belongsTo(Group::class);
    }
}
