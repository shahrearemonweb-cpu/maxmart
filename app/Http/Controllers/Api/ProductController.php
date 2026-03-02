<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Product;
use Illuminate\Http\Request;

class ProductController extends Controller
{
    public function index(Request $request)
    {
        $query = Product::with(['vendor', 'variants.attributeValues', 'attributes.values'])
            ->where('is_active', true);

        // Simple filtering
        if ($request->has('category')) {
            $query->where('category_slug', $request->category);
        }

        if ($request->has('vendor')) {
            $query->whereHas('vendor', function($q) use ($request) {
                $q->where('slug', $request->vendor);
            });
        }

        if ($request->has('featured')) {
            $query->where('is_featured', true);
        }

        $products = $query->latest()->paginate(12);

        return response()->json($products);
    }

    public function show($slug)
    {
        $product = Product::with(['vendor', 'variants.attributeValues', 'attributes.values'])
            ->where('slug', $slug)
            ->where('is_active', true)
            ->firstOrFail();

        return response()->json($product);
    }

    public function featured()
    {
        // For now, just return latest 8 products as featured
        $products = Product::with(['vendor'])
            ->where('is_active', true)
            ->latest()
            ->take(8)
            ->get();

        return response()->json($products);
    }
}
