<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\ApplicantController;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\RoomController;
use App\Http\Controllers\CleanerController;
use App\Http\Controllers\GroupController;
use App\Http\Controllers\ScheduleController;
use App\Http\Controllers\AdminStatsController;
use App\Http\Controllers\RoomAssignmentController;
use App\Http\Controllers\Api\ResourceController;
use App\Http\Controllers\AttendanceController; // <-- you forgot to import this earlier




Route::middleware('auth:sanctum')->get('/user', function (Request $request) {
    return response()->json($request->user());
});


// stat routes
Route::get('/admin/stats', [AdminStatsController::class, 'index']);

// ✅ Auth routes
Route::post('/register', [ApplicantController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);

// ✅ Applicant routes
Route::get('/applicants', [ApplicantController::class, 'index']);
Route::get('/applicants/{id}', [ApplicantController::class, 'show']);
Route::put('/applicants/{id}', [ApplicantController::class, 'update']);
Route::delete('/applicants/{id}', [ApplicantController::class, 'destroy']);

// ✅ Room routes
Route::get('/rooms', [RoomController::class, 'index']);
Route::post('/rooms', [RoomController::class, 'store']);
Route::put('/rooms/{id}', [RoomController::class, 'update']);
Route::delete('/rooms/{id}', [RoomController::class, 'destroy']);
Route::post('/rooms/{id}/assign-cleaner', [RoomController::class, 'assignCleaner']);
Route::post('/rooms/{room}/unassign-cleaner', [RoomController::class, 'unassignCleaner']);

// ✅ Schedule routes
Route::apiResource('schedules', ScheduleController::class);
Route::get('/schedules/cleaners', [ScheduleController::class, 'getCleaners']);
Route::get('/schedules/rooms', [ScheduleController::class, 'getRooms']);

// ✅ Group routes
Route::apiResource('groups', GroupController::class);

// ✅ Resource routes
Route::apiResource('resources', ResourceController::class);

// ✅ Room assignment routes
Route::get('/assigned-rooms', [RoomAssignmentController::class, 'index']);

// ✅ Attendance routes
Route::get('/attendance/{date}', [AttendanceController::class, 'getAttendanceForDate']);
Route::post('/attendance', [AttendanceController::class, 'store']);
