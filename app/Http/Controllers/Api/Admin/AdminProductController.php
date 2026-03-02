<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Product;
use Illuminate\Support\Facades\DB;

class AdminProductController extends Controller
{
    public function index(Request $request)
    {
        $query = Product::with(['vendor:id,shop_name', 'category:id,name']);

        if ($request->has('search')) {
            $search = $request->search;
            $query->where('name', 'like', "%{$search}%")
                  ->orWhere('sku', 'like', "%{$search}%");
        }

        if ($request->has('status') && $request->status !== 'all') {
            $query->where('status', $request->status);
        }

        $products = $query->latest()->paginate(15);

        return response()->json([
            'status' => 'success',
            'data' => $products
        ]);
    }

    public function show($id)
    {
        $product = Product::with(['vendor:id,shop_name', 'category', 'variants', 'brand'])
            ->findOrFail($id);

        return response()->json([
            'status' => 'success',
            'data' => $product
        ]);
    }

    public function updateStatus(Request $request, $id)
    {
        $request->validate([
            'status' => 'required|in:draft,published,suspended,rejected',
        ]);

        $product = Product::findOrFail($id);
        $oldStatus = $product->status;
        $product->status = $request->status;
        $product->save();

        // Log the activity
        DB::table('admin_activity_logs')->insert([
            'admin_id' => $request->user()->id,
            'action' => 'updated_product_status',
            'model' => 'Product',
            'model_id' => $product->id,
            'details' => json_encode([
                'old_status' => $oldStatus,
                'new_status' => $product->status,
                'reason' => $request->reason ?? null
            ]),
            'ip_address' => $request->ip(),
            'created_at' => now(),
            'updated_at' => now(),
        ]);

        return response()->json([
            'status' => 'success',
            'message' => 'Product status updated successfully',
            'data' => $product
        ]);
    }
}
