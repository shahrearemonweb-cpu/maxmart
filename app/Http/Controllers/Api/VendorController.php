<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Vendor;
use Illuminate\Http\Request;

class VendorController extends Controller
{
    public function index()
    {
        $vendors = Vendor::where('status', 'active')
            ->withCount('products')
            ->latest()
            ->paginate(12);

        return response()->json($vendors);
    }

    public function show($slug)
    {
        $vendor = Vendor::where('slug', $slug)
            ->withCount('products')
            ->firstOrFail();

        return response()->json($vendor);
    }

    public function featured()
    {
        $vendors = Vendor::where('status', 'active')
            ->withCount('products')
            ->latest()
            ->take(4)
            ->get();

        return response()->json($vendors);
    }
}
