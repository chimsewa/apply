<?php

namespace App\Http\Controllers;

use App\Models\Group;
use App\Models\Applicant;
use App\Models\Room;
use App\Models\Schedule;

class AdminStatsController extends Controller
{
    public function index()
    {
        return response()->json([
            'groups' => Group::count(),
            'users' => Applicant::count(),
            'rooms' => Room::count(),
            'schedules' => Schedule::count(),
        ]);
    }
}
