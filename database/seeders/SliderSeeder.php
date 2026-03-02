<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Slider;

class SliderSeeder extends Seeder
{
    public function run(): void
    {
        Slider::create([
            'title' => 'Curation Reimagined.',
            'subtitle' => 'Experience the definitive multi-vendor destination. Meticulously curated, globally sourced, and delivered with uncompromising speed.',
            'image' => 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=1600&h=800&fit=crop',
            'button_text' => 'Experience Now',
            'button_link' => '/shop',
            'order' => 1,
            'status' => true,
        ]);

        Slider::create([
            'title' => 'Future of Retail.',
            'subtitle' => 'Next-gen commerce built for speed and luxury. Join the global artisan network today.',
            'image' => 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=1600&h=800&fit=crop',
            'button_text' => 'Join Now',
            'button_link' => '/auth/register',
            'order' => 2,
            'status' => true,
        ]);
    }
}
