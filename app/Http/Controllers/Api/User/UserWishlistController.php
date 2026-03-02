<?php

namespace App\Http\Controllers\Api\User;

use App\Http\Controllers\Controller;
use App\Models\Wishlist;
use Illuminate\Http\Request;

class UserWishlistController extends Controller
{
    /** GET /api/v1/user/wishlist */
    public function index(Request $request)
    {
        $items = $request->user()
            ->wishlist()
            ->with('product:id,name,slug,price,original_price,image,is_active')
            ->latest()
            ->get();

        return response()->json($items);
    }

    /**
     * POST /api/v1/user/wishlist/toggle
     * Adds if not present; removes if already in wishlist.
     */
    public function toggle(Request $request)
    {
        $request->validate(['product_id' => 'required|integer|exists:products,id']);

        $user      = $request->user();
        $productId = $request->product_id;

        $existing = Wishlist::where('user_id', $user->id)
            ->where('product_id', $productId)
            ->first();

        if ($existing) {
            $existing->delete();
            return response()->json(['action' => 'removed', 'in_wishlist' => false]);
        }

        Wishlist::create(['user_id' => $user->id, 'product_id' => $productId]);
        return response()->json(['action' => 'added', 'in_wishlist' => true]);
    }

    /**
     * POST /api/v1/user/wishlist/{id}/move-to-cart
     * Placeholder — actual cart logic lives in the cart session/controller.
     */
    public function moveToCart(Request $request, string $id)
    {
        $item = Wishlist::where('user_id', $request->user()->id)->findOrFail($id);
        $item->delete();

        return response()->json([
            'message'    => 'Item moved to cart.',
            'product_id' => $item->product_id,
        ]);
    }
}
