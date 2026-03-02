<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\VendorWithdrawal;
use App\Models\Vendor;
use App\Models\Order;
use Carbon\Carbon;

class AdminFinanceController extends Controller
{
    public function index()
    {
        $revenue = Order::where('payment_status', 'completed')->sum('total_amount');
        
        // System commission = Sum of (price * quantity - vendor_earning)
        $systemCommission = \DB::table('order_items')
            ->join('orders', 'orders.id', '=', 'order_items.order_id')
            ->where('orders.payment_status', 'completed')
            ->selectRaw('SUM((order_items.price * order_items.quantity) - order_items.vendor_earning) as commission')
            ->value('commission') ?? 0;

        $metrics = [
            'total_revenue' => (float) $revenue,
            'system_commission' => (float) $systemCommission,
            'vendor_balance' => (float) Vendor::sum('balance'),
            'pending_withdrawals' => (float) VendorWithdrawal::where('status', 'pending')->sum('amount'),
        ];

        return response()->json([
            'status' => 'success',
            'data' => [
                'metrics' => $metrics,
                'withdrawals' => VendorWithdrawal::with('vendor:id,shop_name,logo')->latest()->get()
            ]
        ]);
    }

    public function updateWithdrawalStatus(Request $request, $id)
    {
        $request->validate([
            'status' => 'required|in:approved,rejected,completed',
            'admin_note' => 'nullable|string'
        ]);

        $withdrawal = VendorWithdrawal::findOrFail($id);
        $withdrawal->update([
            'status' => $request->status,
            'admin_note' => $request->admin_note,
            'processed_at' => in_array($request->status, ['completed', 'rejected']) ? Carbon::now() : null
        ]);

        return response()->json([
            'status' => 'success',
            'message' => 'Withdrawal status updated successfully',
            'data' => $withdrawal
        ]);
    }
}
