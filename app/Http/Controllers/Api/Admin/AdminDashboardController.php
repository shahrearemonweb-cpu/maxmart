<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Order;
use App\Models\User;
use App\Models\Vendor;
use App\Models\Product;
use App\Models\VendorWithdrawal;
use App\Models\Coupon;
use Carbon\Carbon;

class AdminDashboardController extends Controller
{
    public function overview()
    {
        $now = Carbon::now();
        $thirtyDaysAgo = $now->copy()->subDays(30);

        // Core Metrics
        $totalRevenue = Order::where('payment_status', 'completed')->sum('total_amount');
        $totalSales = Order::whereNotIn('status', ['cancelled'])->count();
        $totalOrders = Order::count();
        $totalVendors = Vendor::count();
        $totalUsers = User::where('role', 'user')->count();
        $pendingOrders = Order::where('status', 'pending')->count();

        // Revenue Chart (Last 7 Days)
        $chartData = [];
        for ($i = 6; $i >= 0; $i--) {
            $date = Carbon::today()->subDays($i);
            $dailyRevenue = Order::where('payment_status', 'completed')
                ->whereDate('created_at', $date)
                ->sum('total_amount');
            
            $chartData[] = [
                'name' => $date->format('D, M j'),
                'revenue' => (float) $dailyRevenue
            ];
        }

        // Recent Orders
        $recentOrders = Order::with('user:id,name,email')
            ->latest()
            ->take(5)
            ->get();

        // Top Vendors (Based on total revenue from order_items)
        $topVendors = Vendor::withCount('products')
            ->join('order_items', 'vendors.id', '=', 'order_items.vendor_id')
            ->join('orders', 'orders.id', '=', 'order_items.order_id')
            ->select('vendors.*')
            ->selectRaw('SUM(order_items.price * order_items.quantity) as total_revenue')
            ->where('orders.status', '!=', 'cancelled')
            ->groupBy('vendors.id')
            ->orderBy('total_revenue', 'desc')
            ->take(5)
            ->get();

        // Trends (Growth compared to previous 30 days)
        $priorThirtyDays = $thirtyDaysAgo->copy()->subDays(30);
        
        $currentRevenue = Order::where('payment_status', 'completed')->where('created_at', '>=', $thirtyDaysAgo)->sum('total_amount');
        $prevRevenue = Order::where('payment_status', 'completed')->whereBetween('created_at', [$priorThirtyDays, $thirtyDaysAgo])->sum('total_amount');
        $revenueTrend = $prevRevenue > 0 ? (($currentRevenue - $prevRevenue) / $prevRevenue) * 100 : 100;

        $currentOrders = Order::where('created_at', '>=', $thirtyDaysAgo)->count();
        $prevOrders = Order::whereBetween('created_at', [$priorThirtyDays, $thirtyDaysAgo])->count();
        $orderTrend = $prevOrders > 0 ? (($currentOrders - $prevOrders) / $prevOrders) * 100 : 100;

        $currentUsers = User::where('role', 'user')->where('created_at', '>=', $thirtyDaysAgo)->count();
        $prevUsers = User::where('role', 'user')->whereBetween('created_at', [$priorThirtyDays, $thirtyDaysAgo])->count();
        $userTrend = $prevUsers > 0 ? (($currentUsers - $prevUsers) / $prevUsers) * 100 : 100;

        return response()->json([
            'status' => 'success',
            'data' => [
                'metrics' => [
                    'totalRevenue' => $totalRevenue,
                    'totalSales' => $totalSales,
                    'totalOrders' => $totalOrders,
                    'totalVendors' => $totalVendors,
                    'totalUsers' => $totalUsers,
                    'pendingOrders' => $pendingOrders,
                    'pendingWithdrawals' => VendorWithdrawal::where('status', 'pending')->count(),
                    'activeCoupons' => Coupon::where('status', true)->where('expires_at', '>', now())->count(),
                    'trends' => [
                        'revenue' => round($revenueTrend, 1),
                        'orders' => round($orderTrend, 1),
                        'users' => round($userTrend, 1),
                    ]
                ],
                'revenueChart' => $chartData,
                'recentOrders' => $recentOrders,
                'topVendors' => $topVendors
            ]
        ]);
    }
}
