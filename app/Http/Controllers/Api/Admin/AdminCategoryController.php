<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Category;
use Illuminate\Support\Str;

class AdminCategoryController extends Controller
{
    public function index()
    {
        $categories = Category::with('parent')->orderBy('position')->get();
        return response()->json(['status' => 'success', 'data' => $categories]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'parent_id' => 'nullable|exists:categories,id',
            'status' => 'boolean',
            'position' => 'integer',
        ]);

        $validated['slug'] = Str::slug($request->name);
        $category = Category::create($validated);

        return response()->json(['status' => 'success', 'data' => $category]);
    }

    public function show($id)
    {
        $category = Category::with('children')->findOrFail($id);
        return response()->json(['status' => 'success', 'data' => $category]);
    }

    public function update(Request $request, $id)
    {
        $category = Category::findOrFail($id);
        $category->update($request->all());
        return response()->json(['status' => 'success', 'data' => $category]);
    }

    public function destroy($id)
    {
        $category = Category::findOrFail($id);
        if ($category->children()->count() > 0) {
            return response()->json(['status' => 'error', 'message' => 'Cannot delete category with children'], 422);
        }
        $category->delete();
        return response()->json(['status' => 'success', 'message' => 'Category deleted']);
    }
}
