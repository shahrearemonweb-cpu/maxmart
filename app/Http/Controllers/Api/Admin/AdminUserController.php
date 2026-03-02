<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\User;
use Illuminate\Support\Facades\DB;

class AdminUserController extends Controller
{
    public function index(Request $request)
    {
        $query = User::query();

        if ($request->has('search')) {
            $search = $request->search;
            $query->where(function($q) use ($search) {
                $q->where('name', 'like', "%{$search}%")
                  ->orWhere('email', 'like', "%{$search}%");
            });
        }

        if ($request->has('role') && $request->role !== 'all') {
            $query->where('role', $request->role);
        }

        if ($request->has('status') && $request->status !== 'all') {
            $query->where('status', $request->status);
        }

        $users = $query->latest()->paginate(15);

        return response()->json([
            'status' => 'success',
            'data' => $users
        ]);
    }

    public function show($id)
    {
        $user = User::withCount('orders')->findOrFail($id);

        return response()->json([
            'status' => 'success',
            'data' => $user
        ]);
    }

    public function updateStatus(Request $request, $id)
    {
        $request->validate([
            'status' => 'required|in:active,suspended,banned',
        ]);

        $user = User::findOrFail($id);
        
        // Prevent modifying super admins
        if ($user->role === 'super_admin') {
            return response()->json([
                'status' => 'error',
                'message' => 'Cannot modify super admin status.'
            ], 403);
        }

        $oldStatus = $user->status;
        $user->status = $request->status;
        $user->save();

        // Log the activity
        DB::table('admin_activity_logs')->insert([
            'admin_id' => $request->user()->id,
            'action' => 'updated_user_status',
            'model' => 'User',
            'model_id' => $user->id,
            'details' => json_encode([
                'old_status' => $oldStatus,
                'new_status' => $request->status,
                'reason' => $request->reason ?? null
            ]),
            'ip_address' => $request->ip(),
            'created_at' => now(),
            'updated_at' => now(),
        ]);

        return response()->json([
            'status' => 'success',
            'message' => 'User status updated successfully',
            'data' => $user
        ]);
    }
}
