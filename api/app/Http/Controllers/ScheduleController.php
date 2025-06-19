<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Schedule;
use Illuminate\Validation\ValidationException;
use Illuminate\Database\Eloquent\ModelNotFoundException;
use Exception;

class ScheduleController extends Controller
{
    public function index()
    {
        $schedules = Schedule::with(['room', 'applicant'])->get();
        return response()->json($schedules);
    }

    public function store(Request $request)
    {
        try {
            \Log::info('Received request data', $request->all());

            $validated = $request->validate([
                'room_id' => 'required|exists:rooms,id',
                'applicant_id' => 'required|exists:applicants,id',
                'date' => 'required|date',
                'start_time' => 'required|date_format:H:i',
                'end_time' => 'required|date_format:H:i|after:start_time',
            ]);

            // Check if room already assigned
            $existingRoom = Schedule::where('room_id', $validated['room_id'])->exists();
            if ($existingRoom) {
                return response()->json([
                    'message' => 'This room has already been assigned to a cleaner'
                ], 422);
            }

            // Check if cleaner already has 3 rooms
            $assignedRoomsCount = Schedule::where('applicant_id', $validated['applicant_id'])->count();
            if ($assignedRoomsCount >= 3) {
                return response()->json([
                    'message' => 'This cleaner has already been assigned to 3 rooms'
                ], 422);
            }

            $schedule = Schedule::create($validated);

            return response()->json([
                'message' => 'Schedule created successfully',
                'schedule' => $schedule
            ], 201);
        } catch (ValidationException $e) {
            return response()->json([
                'message' => 'Validation failed',
                'errors' => $e->errors()
            ], 422);
        } catch (Exception $e) {
            return response()->json([
                'message' => 'Server error',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    public function update(Request $request, $id)
    {
        try {
            $schedule = Schedule::findOrFail($id);

            $room_id = $request->input('room_id', $schedule->room_id);
            $applicant_id = $request->input('applicant_id', $schedule->applicant_id);
            $date = $request->input('date', $schedule->date);
            $start_time = $request->input('start_time', $schedule->start_time);
            $end_time = $request->input('end_time', $schedule->end_time);
            $status = $request->input('status', $schedule->status);

            // Check for room conflict (skip if room unchanged)
            if ($room_id != $schedule->room_id) {
                $existingRoom = Schedule::where('room_id', $room_id)
                    ->where('id', '!=', $id)
                    ->exists();
                if ($existingRoom) {
                    return response()->json([
                        'message' => 'This room has already been assigned to another cleaner'
                    ], 422);
                }
            }

            // Check cleaner room limit (only if applicant_id changes)
            if ($applicant_id != $schedule->applicant_id) {
                $assignedRoomsCount = Schedule::where('applicant_id', $applicant_id)
                    ->where('id', '!=', $id)
                    ->count();
                if ($assignedRoomsCount >= 3) {
                    return response()->json([
                        'message' => 'This cleaner has already been assigned to 3 rooms'
                    ], 422);
                }
            }

            $schedule->room_id = $room_id;
            $schedule->applicant_id = $applicant_id;
            $schedule->date = $date;
            $schedule->start_time = $start_time;
            $schedule->end_time = $end_time;
            $schedule->status = $status;

            $schedule->save();

            return response()->json([
                'message' => 'Schedule updated successfully',
                'schedule' => $schedule
            ]);
        } catch (ModelNotFoundException $e) {
            return response()->json([
                'message' => 'Schedule not found'
            ], 404);
        } catch (Exception $e) {
            return response()->json([
                'message' => 'Server error',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    public function destroy($id)
    {
        try {
            $schedule = Schedule::findOrFail($id);
            $schedule->delete();

            return response()->json([
                'message' => 'Schedule deleted successfully'
            ]);
        } catch (ModelNotFoundException $e) {
            return response()->json([
                'message' => 'Schedule not found'
            ], 404);
        } catch (Exception $e) {
            return response()->json([
                'message' => 'Server error',
                'error' => $e->getMessage()
            ], 500);
        }
    }
}
