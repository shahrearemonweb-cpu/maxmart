<?php

namespace App\Http\Controllers;

use App\Models\Slider;
use Illuminate\Http\Request;

class SliderController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        return Slider::orderBy('order')->get();
    }

    /**
     * Get active sliders for storefront.
     */
    public function active()
    {
        return Slider::where('status', true)->orderBy('order')->get();
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'image' => 'required|string',
            'title' => 'required|string',
            'subtitle' => 'required|string',
            'button_text' => 'nullable|string',
            'button_link' => 'nullable|string',
            'order' => 'integer',
            'status' => 'boolean',
        ]);

        return Slider::create($validated);
    }

    /**
     * Display the specified resource.
     */
    public function show(Slider $slider)
    {
        return $slider;
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Slider $slider)
    {
        $validated = $request->validate([
            'image' => 'string',
            'title' => 'string',
            'subtitle' => 'string',
            'button_text' => 'nullable|string',
            'button_link' => 'nullable|string',
            'order' => 'integer',
            'status' => 'boolean',
        ]);

        $slider->update($validated);
        return $slider;
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Slider $slider)
    {
        $slider->delete();
        return response()->json(['message' => 'Slider deleted successfully']);
    }
}
