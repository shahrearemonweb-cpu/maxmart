<?php
require __DIR__.'/vendor/autoload.php';
$app = require_once __DIR__.'/bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Http\Kernel::class);
$kernel->handle(Illuminate\Http\Request::capture());

use App\Models\Vendor;
use App\Models\Product;

$vendors = Vendor::select('id', 'name', 'shop_name', 'slug')->get();

echo "--- VENDORS ---\n";
foreach ($vendors as $v) {
    echo "ID: {$v->id} | NAME: {$v->name} | SHOP: {$v->shop_name} | SLUG: [{$v->slug}]\n";
}

$sampleProduct = Product::with('vendor')->first();
if ($sampleProduct) {
    echo "\n--- SAMPLE PRODUCT ---\n";
    echo "NAME: {$sampleProduct->name}\n";
    echo "VENDOR ID: {$sampleProduct->vendor_id}\n";
    echo "VENDOR NAME: " . ($sampleProduct->vendor->name ?? 'N/A') . "\n";
    echo "VENDOR SLUG: " . ($sampleProduct->vendor->slug ?? 'N/A') . "\n";
}
