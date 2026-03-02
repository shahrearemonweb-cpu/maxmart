<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class UserWallet extends Model
{
    protected $guarded = ['id'];

    protected $casts = ['balance' => 'float'];

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function transactions()
    {
        return $this->hasMany(WalletTransaction::class, 'wallet_id')->latest();
    }

    /**
     * Add credit to the wallet and record a transaction.
     */
    public function credit(float $amount, string $description, ?string $reference = null): WalletTransaction
    {
        $this->increment('balance', $amount);
        $this->refresh();

        return $this->transactions()->create([
            'type'          => 'credit',
            'amount'        => $amount,
            'description'   => $description,
            'reference'     => $reference,
            'balance_after' => $this->balance,
        ]);
    }

    /**
     * Debit the wallet; throws if insufficient balance.
     */
    public function debit(float $amount, string $description, ?string $reference = null): WalletTransaction
    {
        if ($this->balance < $amount) {
            throw new \RuntimeException('Insufficient wallet balance.');
        }
        $this->decrement('balance', $amount);
        $this->refresh();

        return $this->transactions()->create([
            'type'          => 'debit',
            'amount'        => $amount,
            'description'   => $description,
            'reference'     => $reference,
            'balance_after' => $this->balance,
        ]);
    }
}
