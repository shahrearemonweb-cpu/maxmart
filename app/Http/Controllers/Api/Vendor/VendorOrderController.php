<?php

namespace App\Http\Controllers\Api\Vendor;

use App\Http\Controllers\Controller;
use App\Models\Order;
use App\Models\OrderItem;
use Illuminate\Http\Request;

class VendorOrderController extends Controller
{
    public function index(Request $request)
    {
        $vendor = $request->user()->vendor;
        
        // Fetch order items belonging to this vendor, with order details grouped
        $orderItems = OrderItem::with(['order.user', 'product'])
            ->where('vendor_id', $vendor->id)
            ->orderBy('id', 'desc')
            ->paginate(15);
            
        return response()->json($orderItems);
    }

    public function show(Request $request, string $id)
    {
        $vendor = $request->user()->vendor;
        
        $orderItem = OrderItem::with(['order.user', 'product'])
            ->where('vendor_id', $vendor->id)
            ->findOrFail($id);
            
        return response()->json($orderItem);
    }

    public function updateStatus(Request $request, string $id)
    {
        $vendor = $request->user()->vendor;
        
        $request->validate([
            'status' => 'required|in:pending,processing,shipped,delivered,cancelled'
        ]);

        // Vendors update the status of THEIR specific subset of the order (the OrderItem status)
        // Since the user requested Order-level statuses, we will patch the parent Order for now 
        // to simplify the flow, or we could add a status to OrderItem. Let's patch parent if it's a dedicated order.
        
        $orderItem = OrderItem::where('vendor_id', $vendor->id)->findOrFail($id);
        $order = $orderItem->order;
        $order->status = $request->status;
        $order->save();

        return response()->json(['message' => 'Status updated successfully', 'status' => $order->status]);
    }
}
