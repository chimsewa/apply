<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class AttendanceController extends Controller
{

    public function store(Request $request)
{
    $validated = $request->validate([
        'cleaner_id' => 'required|exists:applicants,id',
        'room_id' => 'required|exists:rooms,id',
        'status' => 'required|in:present,absent,late',
    ]);

    $attendance = Attendance::create([
        'cleaner_id' => $validated['cleaner_id'],
        'room_id' => $validated['room_id'],
        'date' => now()->toDateString(),
        'status' => $validated['status'],
    ]);

    return response()->json(['message' => 'Attendance recorded', 'data' => $attendance], 201);
}

   public function getAttendanceForDate($date)
{
    $attendance = Attendance::with(['cleaner', 'room']) // if related
                    ->whereDate('date', $date)
                    ->get();

    return response()->json($attendance);
}
 
}
