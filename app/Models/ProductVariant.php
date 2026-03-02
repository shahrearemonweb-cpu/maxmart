<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class ProductVariant extends Model
{
    protected $guarded = ['id'];

    protected $casts = [
        'is_active' => 'boolean',
        'price' => 'float',
        'sale_price' => 'float',
        'discount_value' => 'float',
        'stock' => 'integer',
        'shipping_weight' => 'float',
    ];

    public function product()
    {
        return $this->belongsTo(Product::class);
    }

    public function attributeValues()
    {
        return $this->belongsToMany(
            AttributeValue::class,
            'product_variant_attribute_values',
            'product_variant_id',
            'attribute_value_id'
        )->with('attribute');
    }

    public function images()
    {
        return $this->hasMany(VariantImage::class)->orderBy('position');
    }

    /**
     * Computed effective sale price after discount.
     */
    public function getEffectivePriceAttribute(): float
    {
        if ($this->discount_type === 'percentage' && $this->discount_value > 0) {
            return round($this->price * (1 - $this->discount_value / 100), 2);
        }
        if ($this->discount_type === 'fixed' && $this->discount_value > 0) {
            return max(0, $this->price - $this->discount_value);
        }
        return $this->sale_price ?? $this->price;
    }

    /**
     * Build a human-readable label from the variant's attribute values.
     */
    public function getLabelAttribute(): string
    {
        return $this->attributeValues->pluck('value')->join(' / ');
    }
}
