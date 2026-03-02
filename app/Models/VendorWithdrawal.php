<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class VendorWithdrawal extends Model
{
    protected $fillable = [
        'vendor_id', 'amount', 'method', 'payment_details', 
        'status', 'admin_note', 'processed_at'
    ];

    protected $casts = [
        'payment_details' => 'json',
        'processed_at' => 'datetime',
    ];

    public function vendor()
    {
        return $this->belongsTo(Vendor::class);
    }
}
