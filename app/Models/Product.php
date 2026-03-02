<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Product extends Model
{
    protected $guarded = ['id'];

    protected $appends = ['total_stock', 'min_price'];

    public function vendor()
    {
        return $this->belongsTo(Vendor::class);
    }

    public function category()
    {
        return $this->belongsTo(Category::class);
    }

    public function brand()
    {
        return $this->belongsTo(Brand::class);
    }

    public function orderItems()
    {
        return $this->hasMany(OrderItem::class);
    }

    public function attributes()
    {
        return $this->hasMany(ProductAttribute::class)->orderBy('position');
    }

    public function variants()
    {
        return $this->hasMany(ProductVariant::class);
    }

    /**
     * For variable products: sum of all active variant stock.
     * For simple products: the product's own stock field.
     */
    public function getTotalStockAttribute(): int
    {
        if ($this->type === 'variable') {
            return (int) $this->variants()->where('is_active', true)->sum('stock');
        }
        return (int) $this->stock;
    }

    /**
     * For variable products: lowest active variant price.
     */
    public function getMinPriceAttribute(): float
    {
        if ($this->type === 'variable') {
            return (float) $this->variants()->where('is_active', true)->min('price') ?? 0;
        }
        return (float) $this->price;
    }
}

