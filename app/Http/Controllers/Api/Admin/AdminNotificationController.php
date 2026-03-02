<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\AdminNotification;

class AdminNotificationController extends Controller
{
    public function index()
    {
        $notifications = AdminNotification::latest()->take(50)->get();
        $unreadCount = AdminNotification::where('is_read', false)->count();
        
        return response()->json([
            'status' => 'success', 
            'data' => [
                'notifications' => $notifications,
                'unreadCount' => $unreadCount
            ]
        ]);
    }

    public function markAsRead($id)
    {
        $notification = AdminNotification::findOrFail($id);
        $notification->update(['is_read' => true]);
        
        return response()->json(['status' => 'success', 'message' => 'Notification marked as read']);
    }

    public function markAllAsRead()
    {
        AdminNotification::where('is_read', false)->update(['is_read' => true]);
        return response()->json(['status' => 'success', 'message' => 'All notifications marked as read']);
    }

    public function destroy($id)
    {
        AdminNotification::findOrFail($id)->delete();
        return response()->json(['status' => 'success', 'message' => 'Notification deleted']);
    }
}
