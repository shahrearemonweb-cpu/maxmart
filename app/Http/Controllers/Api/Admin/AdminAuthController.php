<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use App\Models\User;

class AdminAuthController extends Controller
{
    public function login(Request $request)
    {
        $request->validate([
            'email'    => 'required|email',
            'password' => 'required',
        ]);

        $user = User::where('email', $request->email)->first();

        // 1. Verify existence & password
        if (!$user || !Hash::check($request->password, $user->password)) {
            return response()->json([
                'status'  => 'error',
                'message' => 'Invalid credentials.',
            ], 401);
        }

        // 2. Verify admin role
        if (!in_array($user->role, ['admin', 'super_admin'])) {
            return response()->json([
                'status'  => 'error',
                'message' => 'Access denied. You do not have admin privileges.',
            ], 403);
        }

        // 3. Issue Token
        $token = $user->createToken('admin-token', ['admin:access'])->plainTextToken;

        return response()->json([
            'status' => 'success',
            'token'  => $token,
            'user'   => $user
        ]);

    }

    public function profile(Request $request)
    {
        return response()->json([
            'status' => 'success',
            'user'   => $request->user(),
        ]);

    }

    public function logout(Request $request)
    {
        // Revoke current admin token
        $request->user()->currentAccessToken()->delete();

        return response()->json([
            'status'  => 'success',
            'message' => 'Admin logged out successfully.',
        ]);
    }
}
