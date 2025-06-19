<?php

namespace App\Http\Controllers;

use App\Models\Room;
use Illuminate\Http\Request;
use Illuminate\Validation\ValidationException;

class RoomController extends Controller
{
    // Get all rooms with their schedules and cleaners
        public function index()
        {
            $rooms = Room::all();
            return response()->json($rooms);
        }


    // Create a new room
    public function store(Request $request)
    {
        $data = $request->validate([
            'room_name' => 'required|string|max:255',
            'building' => 'required|string|max:255',
            'room_type' => 'required|string|max:255',
        ]);

        $room = Room::create($data);
        return response()->json($room, 201);
    }

    // Update an existing room
    public function update(Request $request, $id)
    {
        $room = Room::findOrFail($id);

        $data = $request->validate([
            'room_name' => 'required|string|max:255',
            'building' => 'required|string|max:255',
            'room_type' => 'required|string|max:255',
        ]);

        $room->update($data);

        return response()->json($room);
    }

    // Delete a room
    public function destroy($id)
    {
        $room = Room::findOrFail($id);
        $room->delete();

        return response()->json(['message' => 'Deleted successfully']);
    }

    // Assign a cleaner (applicant) to a room by creating a schedule entry
    public function assignCleaner(Request $request, $id)
    {
        $request->validate([
            'applicant_id' => 'required|exists:applicants,id',
            'date' => 'required|date',
            'start_time' => 'required|date_format:H:i',
            'end_time' => 'required|date_format:H:i|after:start_time',
        ]);

        $room = Room::findOrFail($id);

        // Create schedule record for this room with the assigned cleaner (applicant)
        $schedule = $room->schedules()->create([
            'applicant_id' => $request->applicant_id,
            'date' => $request->date,
            'start_time' => $request->start_time,
            'end_time' => $request->end_time,
        ]);

        return response()->json([
            'message' => 'Cleaner assigned successfully',
            'schedule' => $schedule
        ], 201);
    }

    // Unassign a cleaner from a room by deleting a schedule entry (assuming you identify schedule by ID)
    public function unassignCleaner(Request $request, $roomId)
    {
        $request->validate([
            'schedule_id' => 'required|exists:schedules,id',
        ]);

        $room = Room::findOrFail($roomId);

        $schedule = $room->schedules()->where('id', $request->schedule_id)->first();

        if (!$schedule) {
            return response()->json(['message' => 'Schedule not found for this room'], 404);
        }

        $schedule->delete();

        return response()->json(['message' => 'Cleaner unassigned successfully']);
    }
}
