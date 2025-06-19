<?php

namespace App\Http\Controllers;

use App\Models\Group;
use App\Models\Applicant;
use Illuminate\Http\Request;
use Illuminate\Validation\ValidationException;

class GroupController extends Controller
{
    // GET /api/groups
    public function index()
    {
        $groups = Group::with('members')->get();
        return response()->json($groups);
    }

    // POST /api/groups
    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string',
            'member_ids' => 'nullable|array',
            'member_ids.*' => 'exists:applicants,id',
        ]);

        if (!empty($validated['member_ids'])) {
            $alreadyAssigned = Applicant::whereIn('id', $validated['member_ids'])
                ->whereNotNull('group_id')
                ->exists();

            if ($alreadyAssigned) {
                throw ValidationException::withMessages([
                    'member_ids' => ['One or more cleaners are already assigned to another group.'],
                ]);
            }
        }

        $group = Group::create(['name' => $validated['name']]);

        if (!empty($validated['member_ids'])) {
            Applicant::whereIn('id', $validated['member_ids'])->update(['group_id' => $group->id]);
        }

        return response()->json($group->load('members'), 201);
    }

    // PUT /api/groups/{group}
    public function update(Request $request, Group $group)
    {
        $validated = $request->validate([
            'name' => 'required|string',
            'member_ids' => 'nullable|array',
            'member_ids.*' => 'exists:applicants,id',
        ]);

        if (!empty($validated['member_ids'])) {
            $alreadyAssigned = Applicant::whereIn('id', $validated['member_ids'])
                ->whereNotNull('group_id')
                ->where('group_id', '<>', $group->id)
                ->exists();

            if ($alreadyAssigned) {
                throw ValidationException::withMessages([
                    'member_ids' => ['One or more cleaners are already assigned to another group.'],
                ]);
            }
        }

        $group->update(['name' => $validated['name']]);

        // Clear existing group members before reassigning
        Applicant::where('group_id', $group->id)->update(['group_id' => null]);

        if (!empty($validated['member_ids'])) {
            Applicant::whereIn('id', $validated['member_ids'])->update(['group_id' => $group->id]);
        }

        return response()->json($group->load('members'));
    }

    // DELETE /api/groups/{group}
    public function destroy(Group $group)
    {
        // Optionally clear group_id for members before deleting group
        Applicant::where('group_id', $group->id)->update(['group_id' => null]);

        $group->delete();

        return response()->json(['message' => 'Group deleted']);
    }
}
