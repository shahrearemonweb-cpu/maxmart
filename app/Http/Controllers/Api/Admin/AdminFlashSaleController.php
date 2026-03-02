<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\FlashSale;
use App\Models\FlashSaleProduct;
use Illuminate\Support\Str;

class AdminFlashSaleController extends Controller
{
    public function index()
    {
        $sales = FlashSale::withCount('products')->latest()->get();
        return response()->json(['status' => 'success', 'data' => $sales]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'start_time' => 'required|date',
            'end_time' => 'required|date|after:start_time',
            'status' => 'boolean',
        ]);

        $validated['slug'] = Str::slug($request->title);
        $sale = FlashSale::create($validated);

        return response()->json(['status' => 'success', 'data' => $sale]);
    }

    public function show($id)
    {
        $sale = FlashSale::with('products.product')->findOrFail($id);
        return response()->json(['status' => 'success', 'data' => $sale]);
    }

    public function update(Request $request, $id)
    {
        $sale = FlashSale::findOrFail($id);
        $sale->update($request->all());
        return response()->json(['status' => 'success', 'data' => $sale]);
    }

    public function destroy($id)
    {
        FlashSale::findOrFail($id)->delete();
        return response()->json(['status' => 'success', 'message' => 'Flash sale deleted']);
    }

    public function addProducts(Request $request, $id)
    {
        $request->validate([
            'products' => 'required|array',
            'products.*.product_id' => 'required|exists:products,id',
            'products.*.flash_price' => 'required|numeric',
            'products.*.flash_stock' => 'required|integer',
        ]);

        foreach ($request->products as $item) {
            FlashSaleProduct::updateOrCreate(
                ['flash_sale_id' => $id, 'product_id' => $item['product_id']],
                ['flash_price' => $item['flash_price'], 'flash_stock' => $item['flash_stock']]
            );
        }

        return response()->json(['status' => 'success', 'message' => 'Products added to flash sale']);
    }
}
