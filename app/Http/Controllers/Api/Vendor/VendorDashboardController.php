<?php

namespace App\Http\Controllers\Api\Vendor;

use App\Http\Controllers\Controller;
use App\Models\Product;
use App\Models\OrderItem;
use Illuminate\Http\Request;

class VendorDashboardController extends Controller
{
    public function overview(Request $request)
    {
        $vendor = $request->user()->vendor;

        if (!$vendor) {
            return response()->json(['message' => 'Not a vendor'], 403);
        }

        $totalProducts = Product::where('vendor_id', $vendor->id)->count();
        $totalOrders = OrderItem::where('vendor_id', $vendor->id)->count(); // Simplified to order items for now
        $totalSales = OrderItem::where('vendor_id', $vendor->id)
            ->whereHas('order', function($q) {
                $q->where('payment_status', 'paid')
                  ->orWhere('status', '!=', 'cancelled');
            })
            ->sum('vendor_earning');

        $recentOrders = OrderItem::with(['order.user', 'product'])
            ->where('vendor_id', $vendor->id)
            ->latest()
            ->take(5)
            ->get();

        return response()->json([
            'total_products' => $totalProducts,
            'total_orders' => $totalOrders,
            'total_sales' => $totalSales,
            'recent_orders' => $recentOrders,
            'balance' => $vendor->balance,
        ]);
    }
}
