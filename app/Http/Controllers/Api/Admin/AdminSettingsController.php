<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\SystemSetting;

class AdminSettingsController extends Controller
{
    public function index()
    {
        return response()->json([
            'status' => 'success',
            'data' => SystemSetting::all()
        ]);
    }

    public function update(Request $request)
    {
        $settings = $request->all(); // Expecting key => value pairs

        foreach ($settings as $key => $value) {
            SystemSetting::updateOrCreate(['key' => $key], ['value' => $value]);
        }

        return response()->json([
            'status' => 'success',
            'message' => 'Settings updated successfully'
        ]);
    }
}
