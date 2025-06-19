<?php

namespace App\Http\Controllers;

use App\Models\Applicant;
use Illuminate\Http\Request;

class CleanerController extends Controller
{
    public function index(Request $request)
    
    {
        if ($request->role === 'cleaner') {
            $cleaners = Applicant::where('role', 'cleaner')->get();
            return response()->json($cleaners);
        }

        return response()->json([], 200);
    }
}
