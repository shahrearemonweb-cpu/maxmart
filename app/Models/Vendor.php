<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Vendor extends Model
{
    protected $fillable = [
        'user_id', 'shop_name', 'slug', 'description', 
        'logo', 'banner', 'phone', 'address', 'balance', 'status',
        'is_featured', 'commission_rate', 'trade_license', 'nid', 'total_withdrawn'
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function products()
    {
        return $this->hasMany(Product::class);
    }

    public function orderItems()
    {
        return $this->hasMany(OrderItem::class);
    }

    public function orders()
    {
        return $this->belongsToMany(Order::class, 'order_items', 'vendor_id', 'order_id')->distinct();
    }
}
