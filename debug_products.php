<?php
require 'vendor/autoload.php';
$app = require_once 'bootstrap/app.php';
$app->make(Illuminate\Contracts\Console\Kernel::class)->bootstrap();

echo "--- VENDORS ---\n";
$vendors = App\Models\Vendor::all();
foreach ($vendors as $v) {
    echo "Vendor: {$v->id} | {$v->shop_name} | {$v->slug}\n";
}

echo "\n--- PRODUCTS FOR VENDOR 1 ---\n";
$products = App\Models\Product::with('vendor')->where('vendor_id', 1)->get();
foreach ($products as $p) {
    echo "Product: {$p->id} | {$p->name} | {$p->slug}\n";
    echo "Vendor Info on Product: ";
    if ($p->vendor) {
        echo "{$p->vendor->id} | {$p->vendor->shop_name} | {$p->vendor->slug}\n";
    } else {
        echo "NULL\n";
    }
    echo "Full JSON: " . json_encode($p) . "\n\n";
}
