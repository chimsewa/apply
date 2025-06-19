<?php

namespace App\Http\Controllers;

use App\Models\AssignedRoom;
use Illuminate\Http\Request;

class RoomAssignmentController extends Controller
{
    public function index()
    {
        $assignedRooms = AssignedRoom::all();

        return response()->json($assignedRooms);
    }

    public function unassignCleaner($roomId)
{
    $deleted = \App\Models\Schedule::where('room_id', $roomId)->delete();

    if ($deleted) {
        return response()->json(['message' => 'Cleaner unassigned'], 200);
    } else {
        return response()->json(['message' => 'No cleaner was assigned to this room'], 404);
    }
}

}
