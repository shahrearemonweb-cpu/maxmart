<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\User;
use App\Models\Vendor;
use App\Models\Product;
use App\Models\ProductAttribute;
use App\Models\AttributeValue;
use App\Models\ProductVariant;
use Illuminate\Support\Str;

class ProductDemoSeeder extends Seeder
{
    public function run(): void
    {
        $user = User::where('email', 'vendor@maxmart.com')->first();
        if (!$user || !$user->vendor) {
            $this->command->error('Vendor not found. Please run VendorDataSeeder first.');
            return;
        }

        $vendorId = $user->vendor->id;

        // 1. Create Simple Product
        Product::updateOrCreate(
            ['slug' => 'elite-minimalist-watch', 'vendor_id' => $vendorId],
            [
                'name' => 'Elite Minimalist Watch',
                'description' => 'A beautifully designed minimalist watch for elite professionals. Features a sapphire glass and genuine leather strap.',
                'price' => 199.99,
                'original_price' => 249.99,
                'stock' => 50,
                'sku' => 'EM-WATCH-01',
                'type' => 'simple',
                'is_active' => true,
            ]
        );

        // 2. Create Variable Product
        $variableProduct = Product::updateOrCreate(
            ['slug' => 'saas-performance-sneakers', 'vendor_id' => $vendorId],
            [
                'name' => 'SaaS Performance Sneakers',
                'description' => 'High-performance sneakers designed for long hours of building and shipping. Ergonomic sole and breathable mesh.',
                'price' => 89.99, // Base price
                'original_price' => 120.00,
                'stock' => 0, // Will be calculated from variants
                'sku' => 'SAAS-SNEAK-VAR',
                'type' => 'variable',
                'is_active' => true,
            ]
        );

        // Create Attributes
        $sizeAttr = ProductAttribute::updateOrCreate(
            ['product_id' => $variableProduct->id, 'name' => 'Size'],
            ['position' => 0]
        );

        $colorAttr = ProductAttribute::updateOrCreate(
            ['product_id' => $variableProduct->id, 'name' => 'Design'],
            ['position' => 1]
        );

        // Create Attribute Values
        $v40 = AttributeValue::updateOrCreate(['product_attribute_id' => $sizeAttr->id, 'value' => '40'], ['position' => 0]);
        $v42 = AttributeValue::updateOrCreate(['product_attribute_id' => $sizeAttr->id, 'value' => '42'], ['position' => 1]);
        $v44 = AttributeValue::updateOrCreate(['product_attribute_id' => $sizeAttr->id, 'value' => '44'], ['position' => 2]);

        $vBlack = AttributeValue::updateOrCreate(['product_attribute_id' => $colorAttr->id, 'value' => 'Stealth Black'], ['position' => 0]);
        $vEmerald = AttributeValue::updateOrCreate(['product_attribute_id' => $colorAttr->id, 'value' => 'Hyper Emerald'], ['position' => 1]);

        // Create Variants
        $combinations = [
            ['size' => $v40, 'color' => $vBlack, 'price' => 89.99, 'stock' => 10],
            ['size' => $v42, 'color' => $vBlack, 'price' => 94.99, 'stock' => 15],
            ['size' => $v44, 'color' => $vBlack, 'price' => 99.99, 'stock' => 5],
            ['size' => $v40, 'color' => $vEmerald, 'price' => 89.99, 'stock' => 8],
            ['size' => $v42, 'color' => $vEmerald, 'price' => 94.99, 'stock' => 12],
            ['size' => $v44, 'color' => $vEmerald, 'price' => 99.99, 'stock' => 4],
        ];

        foreach ($combinations as $combo) {
            $variant = ProductVariant::create([
                'product_id' => $variableProduct->id,
                'sku' => 'SAAS-' . strtoupper(Str::slug($combo['size']->value . '-' . $combo['color']->value)),
                'price' => $combo['price'],
                'stock' => $combo['stock'],
                'is_active' => true,
            ]);

            // Map attribute values to variant
            $variant->attributeValues()->attach([$combo['size']->id, $combo['color']->id]);
        }

        $this->command->info('Demo products seeded successfully for Elite Vendor!');
    }
}
