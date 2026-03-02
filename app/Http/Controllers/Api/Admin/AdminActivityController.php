<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class AdminActivityController extends Controller
{
    public function index()
    {
        $logs = DB::table('admin_activity_logs')
            ->leftJoin('users', 'admin_activity_logs.admin_id', '=', 'users.id')
            ->select('admin_activity_logs.*', 'users.name as admin_name')
            ->latest()
            ->paginate(20);

        return response()->json([
            'status' => 'success',
            'data' => $logs
        ]);
    }
}
