<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Page;
use Illuminate\Support\Str;

class AdminPageController extends Controller
{
    public function index()
    {
        return response()->json([
            'status' => 'success',
            'data' => Page::latest()->get()
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'title' => 'required|string',
            'content' => 'nullable|string',
            'status' => 'boolean'
        ]);

        $validated['slug'] = Str::slug($request->title);
        $page = Page::create($validated);

        return response()->json(['status' => 'success', 'data' => $page]);
    }

    public function update(Request $request, $id)
    {
        $page = Page::findOrFail($id);
        $page->update($request->all());
        return response()->json(['status' => 'success', 'data' => $page]);
    }

    public function destroy($id)
    {
        Page::findOrFail($id)->delete();
        return response()->json(['status' => 'success', 'message' => 'Page deleted']);
    }
}
