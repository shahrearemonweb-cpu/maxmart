<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Language;

class AdminLanguageController extends Controller
{
    public function index()
    {
        $languages = Language::all();
        return response()->json(['status' => 'success', 'data' => $languages]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string',
            'code' => 'required|string|unique:languages,code',
            'status' => 'boolean',
            'is_default' => 'boolean',
        ]);

        if ($request->is_default) {
            Language::where('is_default', true)->update(['is_default' => false]);
        }

        $language = Language::create($validated);
        return response()->json(['status' => 'success', 'data' => $language]);
    }

    public function update(Request $request, $id)
    {
        $language = Language::findOrFail($id);
        
        if ($request->has('is_default') && $request->is_default) {
            Language::where('is_default', true)->update(['is_default' => false]);
        }

        $language->update($request->all());
        return response()->json(['status' => 'success', 'data' => $language]);
    }

    public function destroy($id)
    {
        $language = Language::findOrFail($id);
        if ($language->is_default) {
            return response()->json(['status' => 'error', 'message' => 'Cannot delete default language'], 422);
        }
        $language->delete();
        return response()->json(['status' => 'success', 'message' => 'Language deleted']);
    }
}
