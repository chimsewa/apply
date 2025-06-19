<?php

namespace App\Http\Controllers;

use App\Models\Applicant;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;

class ApplicantController extends Controller
{
    public function register(Request $request)
    {
        $validated = $request->validate([
            'title' => 'required|string',
            'firstname' => 'required|string',
            'middlename' => 'nullable|string',
            'lastname' => 'required|string',
            'email' => 'required|email|unique:applicants,email',
            'phone' => 'required|string',
            'dob' => 'required|date',
            'password' => 'required|string|min:8',
            'role' => 'required|string',
            'group_id' => 'nullable|exists:groups,id', // <-- allow group_id on register
        ]);

        $validated['password'] = Hash::make($validated['password']);

        $applicant = Applicant::create($validated);

        return response()->json([
            'message' => 'Applicant registered successfully.',
            'data' => $applicant,
        ], 201);
    }

    public function index(Request $request) {
        $role = $request->query('role');

        if ($role === 'cleaner') {
            // Return only cleaners
            $cleaners = Applicant::where('role', 'cleaner')->get();
            return response()->json($cleaners);
        }

        // Return all applicants
        $applicants = Applicant::all();
        return response()->json($applicants);
    }

    public function update(Request $request, $id)
    {
        $applicant = Applicant::findOrFail($id);

        $validated = $request->validate([
            'title' => 'nullable|string',
            'firstname' => 'required|string',
            'lastname' => 'required|string',
            'email' => "required|email|unique:applicants,email,{$id}",
            'phone' => 'nullable|string',
            'dob' => 'nullable|date',
            'role' => 'required|string',
            'group_id' => 'nullable|exists:groups,id', // <-- allow group_id on update
        ]);

        $applicant->update($validated);

        return response()->json([
            'message' => 'Applicant updated successfully.',
            'data' => $applicant,
        ]);
    }

    public function destroy($id)
    {
        $applicant = Applicant::findOrFail($id);
        $applicant->delete();

        return response()->json([
            'message' => 'Applicant deleted successfully.',
        ]);
    }

    public function show($id)
    {
        // Optionally eager load group data
        $applicant = Applicant::with('group')->findOrFail($id);

        return response()->json($applicant);
    }
}
