<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Order extends Model
{
    protected $guarded = ['id'];

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function items()
    {
        return $this->hasMany(OrderItem::class);
    }

    public function returns()
    {
        return $this->hasMany(OrderReturn::class);
    }

    /**
     * Computed: whether this order can still be cancelled.
     */
    public function getIsCancellableAttribute(): bool
    {
        return in_array($this->status, ['pending', 'processing']);
    }

    /**
     * Computed: whether this order is eligible for a return.
     */
    public function getIsReturnableAttribute(): bool
    {
        return $this->status === 'delivered' && $this->returns()->count() === 0;
    }
}

