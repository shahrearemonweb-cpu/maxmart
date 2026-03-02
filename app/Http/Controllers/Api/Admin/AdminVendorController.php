<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Vendor;
use Illuminate\Support\Facades\DB;

class AdminVendorController extends Controller
{
    public function index(Request $request)
    {
        $query = Vendor::with('user:id,name,email,avatar')
            ->withCount('products', 'orders');

        if ($request->has('search')) {
            $search = $request->search;
            $query->where(function ($q) use ($search) {
                $q->where('shop_name', 'like', "%{$search}%")
                  ->orWhereHas('user', function ($qu) use ($search) {
                      $qu->where('name', 'like', "%{$search}%")
                        ->orWhere('email', 'like', "%{$search}%");
                  });
            });
        }

        if ($request->has('status') && $request->status !== 'all') {
            $query->where('status', $request->status);
        }

        $vendors = $query->latest()->paginate(15);

        return response()->json([
            'status' => 'success',
            'data' => $vendors
        ]);
    }

    public function show($id)
    {
        $vendor = Vendor::with(['user:id,name,email,avatar,phone', 'products' => function($q) {
            $q->latest()->take(5);
        }])
        ->withCount('products', 'orders')
        ->withSum('orderItems as total_revenue', 'price')
        ->findOrFail($id);

        return response()->json([
            'status' => 'success',
            'data' => $vendor
        ]);
    }

    public function update(Request $request, $id)
    {
        $vendor = Vendor::findOrFail($id);
        $validated = $request->validate([
            'shop_name' => 'sometimes|required|string|max:255',
            'description' => 'nullable|string',
            'phone' => 'nullable|string|max:20',
            'address' => 'nullable|string',
            'commission_rate' => 'nullable|numeric|min:0|max:100',
            'is_featured' => 'nullable|boolean',
        ]);

        $vendor->update($validated);

        return response()->json([
            'status' => 'success',
            'message' => 'Vendor profile updated',
            'data' => $vendor
        ]);
    }

    public function toggleFeatured($id)
    {
        $vendor = Vendor::findOrFail($id);
        $vendor->is_featured = !$vendor->is_featured;
        $vendor->save();

        return response()->json([
            'status' => 'success',
            'message' => $vendor->is_featured ? 'Vendor featured' : 'Vendor unfeatured',
            'data' => $vendor
        ]);
    }

    public function impersonate($id)
    {
        $vendor = Vendor::findOrFail($id);
        $user = $vendor->user;

        if (!$user) {
            return response()->json(['status' => 'error', 'message' => 'No user associated with this vendor'], 422);
        }

        // Create a temporary token for the admin to use as this user
        $token = $user->createToken('admin_impersonate')->plainTextToken;

        return response()->json([
            'status' => 'success',
            'message' => 'Impersonation token generated',
            'data' => [
                'token' => $token,
                'user' => $user,
                'redirect_to' => '/vendor'
            ]
        ]);
    }

    public function updateStatus(Request $request, $id)
    {
        $request->validate([
            'status' => 'required|in:pending,active,suspended,rejected',
        ]);

        $vendor = Vendor::findOrFail($id);
        $oldStatus = $vendor->status;
        $vendor->status = $request->status;
        
        if ($request->status === 'active' && !$vendor->is_verified) {
             $vendor->is_verified = true;
        }

        $vendor->save();

        // Log the activity
        DB::table('admin_activity_logs')->insert([
            'admin_id' => $request->user()->id,
            'action' => 'updated_vendor_status',
            'model' => 'Vendor',
            'model_id' => $vendor->id,
            'details' => json_encode([
                'old_status' => $oldStatus,
                'new_status' => $vendor->status,
                'reason' => $request->reason ?? null
            ]),
            'ip_address' => $request->ip(),
            'created_at' => now(),
            'updated_at' => now(),
        ]);

        return response()->json([
            'status' => 'success',
            'message' => 'Vendor status updated successfully',
            'data' => $vendor
        ]);
    }
}
