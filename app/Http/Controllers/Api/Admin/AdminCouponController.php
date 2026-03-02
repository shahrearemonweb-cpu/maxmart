<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Coupon;

class AdminCouponController extends Controller
{
    public function index()
    {
        return response()->json([
            'status' => 'success',
            'data' => Coupon::latest()->get()
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'code' => 'required|string|unique:coupons',
            'type' => 'required|in:fixed,percentage',
            'value' => 'required|numeric',
            'min_spend' => 'nullable|numeric',
            'usage_limit' => 'nullable|integer',
            'starts_at' => 'nullable|date',
            'expires_at' => 'nullable|date',
        ]);

        $coupon = Coupon::create($validated);

        return response()->json([
            'status' => 'success',
            'data' => $coupon
        ]);
    }

    public function update(Request $request, $id)
    {
        $coupon = Coupon::findOrFail($id);
        
        $validated = $request->validate([
            'code' => 'sometimes|required|string|unique:coupons,code,'.$id,
            'status' => 'sometimes|boolean',
            'value' => 'sometimes|numeric',
            // ... add other validations as needed
        ]);

        $coupon->update($validated);

        return response()->json([
            'status' => 'success',
            'data' => $coupon
        ]);
    }

    public function destroy($id)
    {
        Coupon::findOrFail($id)->delete();
        return response()->json(['status' => 'success', 'message' => 'Coupon deleted']);
    }
}
