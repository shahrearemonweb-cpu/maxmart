<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Illuminate\Support\Str;
use Laravel\Sanctum\HasApiTokens;

class User extends Authenticatable
{
    use HasApiTokens, HasFactory, Notifiable;

    protected $fillable = [
        'name', 'email', 'password', 'role',
        'phone', 'avatar',
        'loyalty_points', 'referral_code', 'referred_by',
    ];

    protected $hidden = ['password', 'remember_token'];

    protected function casts(): array
    {
        return [
            'email_verified_at' => 'datetime',
            'password'          => 'hashed',
            'loyalty_points'    => 'integer',
        ];
    }

    // ── Existing ─────────────────────────────────────────────────────────────

    public function vendor()
    {
        return $this->hasOne(Vendor::class);
    }

    public function orders()
    {
        return $this->hasMany(Order::class)->latest();
    }

    // ── New ──────────────────────────────────────────────────────────────────

    public function addresses()
    {
        return $this->hasMany(UserAddress::class);
    }

    public function defaultAddress()
    {
        return $this->hasOne(UserAddress::class)->where('is_default', true);
    }

    public function wishlist()
    {
        return $this->hasMany(Wishlist::class);
    }

    public function wishlistProducts()
    {
        return $this->belongsToMany(Product::class, 'wishlists')->withTimestamps();
    }

    public function wallet()
    {
        return $this->hasOne(UserWallet::class);
    }

    public function returns()
    {
        return $this->hasMany(OrderReturn::class);
    }

    public function referredUsers()
    {
        return $this->hasMany(User::class, 'referred_by');
    }

    // ── Helpers ───────────────────────────────────────────────────────────────

    /**
     * Ensure the user always has a wallet; create one if missing.
     */
    public function getOrCreateWallet(): UserWallet
    {
        return $this->wallet ?? $this->wallet()->create(['balance' => 0]);
    }

    /**
     * Award loyalty points to the user.
     */
    public function awardPoints(int $points): void
    {
        $this->increment('loyalty_points', $points);
    }

    /**
     * Generate a unique referral code if not already set.
     */
    public static function generateReferralCode(): string
    {
        do {
            $code = strtoupper(Str::random(8));
        } while (static::where('referral_code', $code)->exists());

        return $code;
    }
}

