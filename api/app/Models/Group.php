<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use App\Models\Applicant;

class Group extends Model
{
    use HasFactory;

    protected $fillable = ['name'];
// In Group.php model
        public function members()
        {
            return $this->hasMany(Applicant::class, 'group_id');
        }

}
