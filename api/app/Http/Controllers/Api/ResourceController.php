<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Resource;
use Illuminate\Http\Request;

class ResourceController extends Controller
{
    // Get all resources
    public function index()
    {
        return Resource::all();
    }

    // Store a new resource
    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string',
            'description' => 'nullable|string',
            'quantity' => 'required|integer|min:0',
            'status' => 'nullable|string',
        ]);

        $resource = Resource::create($validated);

        return response()->json($resource, 201);
    }

    // Show a single resource
    public function show($id)
    {
        $resource = Resource::findOrFail($id);
        return $resource;
    }

    // Update resource
    public function update(Request $request, $id)
    {
        $resource = Resource::findOrFail($id);

        $validated = $request->validate([
            'name' => 'required|string',
            'description' => 'nullable|string',
            'quantity' => 'required|integer|min:0',
            'status' => 'nullable|string',
        ]);

        $resource->update($validated);

        return response()->json($resource, 200);
    }

    // Delete resource
    public function destroy($id)
    {
        $resource = Resource::findOrFail($id);
        $resource->delete();

        return response()->json(['message' => 'Resource deleted successfully'], 200);
    }
}
