<?php
require __DIR__.'/vendor/autoload.php';
$app = require_once __DIR__.'/bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Http\Kernel::class);
$kernel->handle(Illuminate\Http\Request::capture());

use App\Models\User;
use App\Models\Vendor;
use Illuminate\Support\Facades\Hash;

$email = 'vendor@maxmart.com';
$user = User::where('email', $email)->first();

if (!$user) {
    echo "USER_NOT_FOUND\n";
} else {
    echo "USER_FOUND\n";
    echo "NAME: " . $user->name . "\n";
    echo "HAS_VENDOR: " . ($user->vendor ? 'YES' : 'NO') . "\n";
    echo "PASSWORD_MATCH: " . (Hash::check('password123', $user->password) ? 'YES' : 'NO') . "\n";
    if ($user->vendor) {
        echo "SHOP_NAME: " . $user->vendor->shop_name . "\n";
        echo "STATUS: " . $user->vendor->status . "\n";
    }
}
