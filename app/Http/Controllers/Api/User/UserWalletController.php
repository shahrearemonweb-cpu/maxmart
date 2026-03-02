<?php

namespace App\Http\Controllers\Api\User;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

class UserWalletController extends Controller
{
    /** GET /api/v1/user/wallet */
    public function show(Request $request)
    {
        $wallet = $request->user()->getOrCreateWallet();
        return response()->json($wallet);
    }

    /** GET /api/v1/user/wallet/transactions */
    public function transactions(Request $request)
    {
        $wallet       = $request->user()->getOrCreateWallet();
        $transactions = $wallet->transactions()->paginate(20);
        return response()->json($transactions);
    }

    /** GET /api/v1/user/loyalty */
    public function loyalty(Request $request)
    {
        $user = $request->user();

        return response()->json([
            'points'         => $user->loyalty_points,
            'referral_code'  => $user->referral_code,
            'referred_count' => $user->referredUsers()->count(),
            'points_value'   => round($user->loyalty_points / 100, 2), // $1 per 100 points
        ]);
    }
}
