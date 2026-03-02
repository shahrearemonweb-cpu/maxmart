<?php
require 'vendor/autoload.php';
$app = require_once 'bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

$vendors = App\Models\Vendor::all();
$users_with_vendor_role = App\Models\User::where('role', 'vendor')->get();

echo "Vendors in vendors table: " . count($vendors) . "\n";
foreach ($vendors as $v) {
    echo "- ID: {$v->id}, UserID: {$v->user_id}, Shop: {$v->shop_name}, Status: {$v->status}\n";
}

echo "\nUsers with vendor role: " . $users_with_vendor_role->count() . "\n";
foreach ($users_with_vendor_role as $u) {
    echo "- ID: {$u->id}, Email: {$u->email}, Name: {$u->name}\n";
}
