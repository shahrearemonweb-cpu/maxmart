<?php

namespace App\Http\Controllers\Api\User;

use App\Http\Controllers\Controller;
use App\Models\UserAddress;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class UserAddressController extends Controller
{
    /** GET /api/v1/user/addresses */
    public function index(Request $request)
    {
        return response()->json($request->user()->addresses()->orderByDesc('is_default')->get());
    }

    /** POST /api/v1/user/addresses */
    public function store(Request $request)
    {
        $data = $request->validate([
            'label'          => 'required|string|max:50',
            'recipient_name' => 'required|string|max:255',
            'phone'          => 'nullable|string|max:20',
            'line1'          => 'required|string|max:255',
            'line2'          => 'nullable|string|max:255',
            'city'           => 'required|string|max:100',
            'state'          => 'nullable|string|max:100',
            'zip'            => 'nullable|string|max:20',
            'country'        => 'required|string|max:2',
            'is_default'     => 'boolean',
        ]);

        return DB::transaction(function () use ($request, $data) {
            if (!empty($data['is_default'])) {
                $request->user()->addresses()->update(['is_default' => false]);
            }

            // First address is always default
            $hasAddresses = $request->user()->addresses()->exists();
            if (!$hasAddresses) {
                $data['is_default'] = true;
            }

            $address = $request->user()->addresses()->create($data);
            return response()->json($address, 201);
        });
    }

    /** PUT /api/v1/user/addresses/{id} */
    public function update(Request $request, string $id)
    {
        $address = UserAddress::where('user_id', $request->user()->id)->findOrFail($id);

        $data = $request->validate([
            'label'          => 'sometimes|required|string|max:50',
            'recipient_name' => 'sometimes|required|string|max:255',
            'phone'          => 'nullable|string|max:20',
            'line1'          => 'sometimes|required|string|max:255',
            'line2'          => 'nullable|string|max:255',
            'city'           => 'sometimes|required|string|max:100',
            'state'          => 'nullable|string|max:100',
            'zip'            => 'nullable|string|max:20',
            'country'        => 'sometimes|required|string|max:2',
        ]);

        $address->update($data);

        return response()->json($address);
    }

    /** DELETE /api/v1/user/addresses/{id} */
    public function destroy(Request $request, string $id)
    {
        $address = UserAddress::where('user_id', $request->user()->id)->findOrFail($id);

        if ($address->is_default) {
            return response()->json(['message' => 'Cannot delete your default address.'], 422);
        }

        $address->delete();
        return response()->json(['message' => 'Address deleted.']);
    }

    /** PATCH /api/v1/user/addresses/{id}/set-default */
    public function setDefault(Request $request, string $id)
    {
        $user    = $request->user();
        $address = UserAddress::where('user_id', $user->id)->findOrFail($id);

        DB::transaction(function () use ($user, $address) {
            $user->addresses()->update(['is_default' => false]);
            $address->update(['is_default' => true]);
        });

        return response()->json(['message' => 'Default address updated.', 'address' => $address]);
    }
}
