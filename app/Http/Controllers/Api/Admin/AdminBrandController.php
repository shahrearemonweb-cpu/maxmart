<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Brand;
use Illuminate\Support\Str;

class AdminBrandController extends Controller
{
    public function index()
    {
        $brands = Brand::latest()->get();
        return response()->json(['status' => 'success', 'data' => $brands]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'status' => 'boolean',
            'is_featured' => 'boolean',
        ]);

        $validated['slug'] = Str::slug($request->name);
        $brand = Brand::create($validated);

        return response()->json(['status' => 'success', 'data' => $brand]);
    }

    public function show($id)
    {
        $brand = Brand::findOrFail($id);
        return response()->json(['status' => 'success', 'data' => $brand]);
    }

    public function update(Request $request, $id)
    {
        $brand = Brand::findOrFail($id);
        $brand->update($request->all());
        return response()->json(['status' => 'success', 'data' => $brand]);
    }

    public function destroy($id)
    {
        Brand::findOrFail($id)->delete();
        return response()->json(['status' => 'success', 'message' => 'Brand deleted']);
    }
}
