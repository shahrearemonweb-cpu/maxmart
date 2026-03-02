<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Str;

class FlashSale extends Model
{
    protected $fillable = ['title', 'slug', 'start_time', 'end_time', 'status'];

    protected $casts = [
        'start_time' => 'datetime',
        'end_time' => 'datetime',
        'status' => 'boolean',
    ];

    protected static function boot()
    {
        parent::boot();
        static::creating(function ($sale) {
            if (!$sale->slug) {
                $sale->slug = Str::slug($sale->title);
            }
        });
    }

    public function products()
    {
        return $this->hasMany(FlashSaleProduct::class);
    }
}
