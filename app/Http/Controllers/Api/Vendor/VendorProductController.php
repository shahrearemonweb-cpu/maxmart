<?php

namespace App\Http\Controllers\Api\Vendor;

use App\Http\Controllers\Controller;
use App\Models\AttributeValue;
use App\Models\Product;
use App\Models\ProductAttribute;
use App\Models\ProductVariant;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;

class VendorProductController extends Controller
{
    // ─────────────────────────────── HELPERS ────────────────────────────────

    private function getVendor(Request $request)
    {
        return $request->user()->vendor;
    }

    private function variantRules(bool $required = true): array
    {
        $req = $required ? 'required' : 'sometimes|required';
        return [
            'variants'                        => 'array',
            'variants.*.id'                   => 'nullable|integer|exists:product_variants,id',
            'variants.*.sku'                  => 'nullable|string|max:100',
            'variants.*.barcode'              => 'nullable|string|max:100',
            'variants.*.price'                => "$req|numeric|min:0",
            'variants.*.sale_price'           => 'nullable|numeric|min:0',
            'variants.*.discount_type'        => 'in:none,percentage,fixed',
            'variants.*.discount_value'       => 'nullable|numeric|min:0',
            'variants.*.stock'                => "$req|integer|min:0",
            'variants.*.shipping_weight'      => 'nullable|numeric|min:0',
            'variants.*.is_active'            => 'boolean',
            'variants.*.attribute_value_ids'  => 'array',
            'variants.*.attribute_value_ids.*'=> 'integer|exists:attribute_values,id',
        ];
    }

    // ────────────────────────────── PRODUCTS ────────────────────────────────

    /**
     * GET /api/v1/vendor/products
     */
    public function index(Request $request)
    {
        $vendor = $this->getVendor($request);
        $query  = Product::where('vendor_id', $vendor->id)
            ->withCount('variants')
            ->orderByDesc('id');

        if ($request->search) {
            $query->where('name', 'like', '%' . $request->search . '%');
        }
        if ($request->type) {
            $query->where('type', $request->type);
        }

        return response()->json($query->paginate(15));
    }

    /**
     * POST /api/v1/vendor/products
     */
    public function store(Request $request)
    {
        $vendor = $this->getVendor($request);

        $base = $request->validate([
            'name'           => 'required|string|max:255',
            'description'    => 'nullable|string',
            'type'           => 'required|in:simple,variable',
            'price'          => 'required_if:type,simple|nullable|numeric|min:0',
            'original_price' => 'nullable|numeric|min:0',
            'stock'          => 'required_if:type,simple|nullable|integer|min:0',
            'sku'            => 'nullable|string|unique:products',
            'is_active'      => 'boolean',
            // Attributes for variable
            'attributes'                   => 'required_if:type,variable|array',
            'attributes.*.name'            => 'required|string|max:100',
            'attributes.*.values'          => 'required|array|min:1',
            'attributes.*.values.*.value'  => 'required|string|max:100',
            'attributes.*.values.*.color_swatch' => 'nullable|string|max:20',
            ...$this->variantRules(),
        ]);

        return DB::transaction(function () use ($request, $vendor, $base) {
            $product = Product::create([
                'vendor_id'      => $vendor->id,
                'name'           => $base['name'],
                'slug'           => Str::slug($base['name']) . '-' . uniqid(),
                'description'    => $base['description'] ?? null,
                'type'           => $base['type'],
                'price'          => $base['price'] ?? 0,
                'original_price' => $base['original_price'] ?? null,
                'stock'          => $base['stock'] ?? 0,
                'sku'            => $base['sku'] ?? null,
                'is_active'      => $base['is_active'] ?? true,
            ]);

            if ($base['type'] === 'variable') {
                $this->syncAttributes($product, $request->attributes ?? []);
                $this->syncVariants($product, $request->variants ?? []);
                // Denormalise min price and total stock onto the product row
                $this->recalculateProductAggregates($product);
            }

            return response()->json(
                $product->load(['attributes.values', 'variants.attributeValues', 'variants.images']),
                201
            );
        });
    }

    /**
     * GET /api/v1/vendor/products/{id}
     */
    public function show(Request $request, string $id)
    {
        $vendor  = $this->getVendor($request);
        $product = Product::where('vendor_id', $vendor->id)
            ->with(['attributes.values', 'variants.attributeValues.attribute', 'variants.images'])
            ->findOrFail($id);

        return response()->json($product);
    }

    /**
     * PUT /api/v1/vendor/products/{id}
     */
    public function update(Request $request, string $id)
    {
        $vendor  = $this->getVendor($request);
        $product = Product::where('vendor_id', $vendor->id)->findOrFail($id);

        $base = $request->validate([
            'name'           => 'sometimes|required|string|max:255',
            'description'    => 'nullable|string',
            'type'           => 'sometimes|required|in:simple,variable',
            'price'          => 'nullable|numeric|min:0',
            'original_price' => 'nullable|numeric|min:0',
            'stock'          => 'nullable|integer|min:0',
            'sku'            => ['nullable', 'string', Rule::unique('products')->ignore($product->id)],
            'is_active'      => 'boolean',
            'attributes'                   => 'array',
            'attributes.*.name'            => 'required|string|max:100',
            'attributes.*.values'          => 'required|array|min:1',
            'attributes.*.values.*.value'  => 'required|string|max:100',
            'attributes.*.values.*.color_swatch' => 'nullable|string|max:20',
            ...$this->variantRules(false),
        ]);

        return DB::transaction(function () use ($request, $product, $base) {
            if (isset($base['name']) && $base['name'] !== $product->name) {
                $product->slug = Str::slug($base['name']) . '-' . uniqid();
            }
            $product->fill($base)->save();

            if (($base['type'] ?? $product->type) === 'variable') {
                if ($request->has('attributes')) {
                    $this->syncAttributes($product, $request->attributes);
                }
                if ($request->has('variants')) {
                    $this->syncVariants($product, $request->variants);
                }
                $this->recalculateProductAggregates($product);
            }

            return response()->json(
                $product->load(['attributes.values', 'variants.attributeValues.attribute', 'variants.images'])
            );
        });
    }

    /**
     * DELETE /api/v1/vendor/products/{id}
     */
    public function destroy(Request $request, string $id)
    {
        $vendor  = $this->getVendor($request);
        $product = Product::where('vendor_id', $vendor->id)->findOrFail($id);
        $product->delete(); // FK cascades handle child records

        return response()->json(['message' => 'Product deleted successfully']);
    }

    // ──────────────────────────── VARIANT CRUD ──────────────────────────────

    /**
     * POST /api/v1/vendor/products/{product}/variants
     */
    public function storeVariant(Request $request, string $productId)
    {
        $vendor  = $this->getVendor($request);
        $product = Product::where('vendor_id', $vendor->id)->findOrFail($productId);

        $data = $request->validate([
            'sku'                  => 'nullable|string|unique:product_variants',
            'barcode'              => 'nullable|string',
            'price'                => 'required|numeric|min:0',
            'sale_price'           => 'nullable|numeric|min:0',
            'discount_type'        => 'in:none,percentage,fixed',
            'discount_value'       => 'nullable|numeric|min:0',
            'stock'                => 'required|integer|min:0',
            'shipping_weight'      => 'nullable|numeric|min:0',
            'is_active'            => 'boolean',
            'attribute_value_ids'  => 'array',
            'attribute_value_ids.*'=> 'integer|exists:attribute_values,id',
        ]);

        $variant = DB::transaction(function () use ($product, $data) {
            $variant = $product->variants()->create($data);
            if (!empty($data['attribute_value_ids'])) {
                $variant->attributeValues()->sync($data['attribute_value_ids']);
            }
            $this->recalculateProductAggregates($product);
            return $variant->load(['attributeValues.attribute', 'images']);
        });

        return response()->json($variant, 201);
    }

    /**
     * PUT /api/v1/vendor/products/{product}/variants/{variant}
     */
    public function updateVariant(Request $request, string $productId, string $variantId)
    {
        $vendor  = $this->getVendor($request);
        $product = Product::where('vendor_id', $vendor->id)->findOrFail($productId);
        $variant = ProductVariant::where('product_id', $product->id)->findOrFail($variantId);

        $data = $request->validate([
            'sku'                  => ['nullable', 'string', Rule::unique('product_variants')->ignore($variant->id)],
            'barcode'              => 'nullable|string',
            'price'                => 'sometimes|required|numeric|min:0',
            'sale_price'           => 'nullable|numeric|min:0',
            'discount_type'        => 'in:none,percentage,fixed',
            'discount_value'       => 'nullable|numeric|min:0',
            'stock'                => 'sometimes|required|integer|min:0',
            'shipping_weight'      => 'nullable|numeric|min:0',
            'is_active'            => 'boolean',
            'attribute_value_ids'  => 'array',
            'attribute_value_ids.*'=> 'integer|exists:attribute_values,id',
        ]);

        DB::transaction(function () use ($variant, $data, $product) {
            $variant->update($data);
            if (array_key_exists('attribute_value_ids', $data)) {
                $variant->attributeValues()->sync($data['attribute_value_ids']);
            }
            $this->recalculateProductAggregates($product);
        });

        return response()->json($variant->load(['attributeValues.attribute', 'images']));
    }

    /**
     * DELETE /api/v1/vendor/products/{product}/variants/{variant}
     */
    public function destroyVariant(Request $request, string $productId, string $variantId)
    {
        $vendor  = $this->getVendor($request);
        $product = Product::where('vendor_id', $vendor->id)->findOrFail($productId);
        $variant = ProductVariant::where('product_id', $product->id)->findOrFail($variantId);

        DB::transaction(function () use ($variant, $product) {
            $variant->delete();
            $this->recalculateProductAggregates($product);
        });

        return response()->json(['message' => 'Variant deleted']);
    }

    /**
     * POST /api/v1/vendor/products/{product}/variants/bulk-update
     * Body: { field: 'price'|'stock'|'is_active', value: mixed, variant_ids: [..] }
     */
    public function bulkUpdateVariants(Request $request, string $productId)
    {
        $vendor  = $this->getVendor($request);
        $product = Product::where('vendor_id', $vendor->id)->findOrFail($productId);

        $data = $request->validate([
            'field'        => 'required|in:price,sale_price,stock,discount_value,discount_type,is_active,shipping_weight',
            'value'        => 'required',
            'variant_ids'  => 'required|array',
            'variant_ids.*'=> 'integer',
        ]);

        DB::transaction(function () use ($product, $data) {
            ProductVariant::where('product_id', $product->id)
                ->whereIn('id', $data['variant_ids'])
                ->update([$data['field'] => $data['value']]);
            $this->recalculateProductAggregates($product);
        });

        return response()->json(['message' => 'Variants updated successfully']);
    }

    /**
     * POST /api/v1/vendor/products/{product}/images (placeholder for image upload)
     */
    public function uploadImages(Request $request, string $id)
    {
        $vendor  = $this->getVendor($request);
        $product = Product::where('vendor_id', $vendor->id)->findOrFail($id);

        return response()->json(['message' => 'Images uploaded successfully']);
    }

    // ─────────────────────────── PRIVATE HELPERS ────────────────────────────

    /**
     * Replace the product's attributes and their values wholesale.
     * We delete attributes not in the incoming set, upsert the rest.
     */
    private function syncAttributes(Product $product, array $attributesInput): void
    {
        // Keep track of which attribute IDs we touched
        $keptAttrIds = [];

        foreach ($attributesInput as $position => $attrData) {
            $attr = ProductAttribute::updateOrCreate(
                ['product_id' => $product->id, 'name' => $attrData['name']],
                ['position' => $position]
            );
            $keptAttrIds[] = $attr->id;

            $keptValueIds = [];
            foreach ($attrData['values'] as $vPos => $valueData) {
                $val = AttributeValue::updateOrCreate(
                    ['product_attribute_id' => $attr->id, 'value' => $valueData['value']],
                    ['color_swatch' => $valueData['color_swatch'] ?? null, 'position' => $vPos]
                );
                $keptValueIds[] = $val->id;
            }
            // Remove stale values for this attribute
            $attr->values()->whereNotIn('id', $keptValueIds)->delete();
        }

        // Remove stale attributes (cascades to values + pivot rows)
        $product->attributes()->whereNotIn('id', $keptAttrIds)->delete();
    }

    /**
     * Upsert or create variants. Variants with an id are updated;
     * new ones (no id) are created. Does NOT delete unlisted variants
     * to avoid accidental data loss — use destroyVariant for that.
     */
    private function syncVariants(Product $product, array $variantsInput): void
    {
        foreach ($variantsInput as $row) {
            $variantData = collect($row)->except('attribute_value_ids')->toArray();

            if (!empty($row['id'])) {
                $variant = ProductVariant::where('product_id', $product->id)
                    ->find($row['id']);
                if ($variant) {
                    $variant->update($variantData);
                }
            } else {
                $variant = $product->variants()->create($variantData);
            }

            if ($variant && isset($row['attribute_value_ids'])) {
                $variant->attributeValues()->sync($row['attribute_value_ids']);
            }
        }
    }

    /**
     * Denormalise aggregate values back onto the products row for fast listing queries.
     */
    private function recalculateProductAggregates(Product $product): void
    {
        if ($product->type === 'variable') {
            $product->refresh();
            $product->stock = $product->variants()->where('is_active', true)->sum('stock');
            $product->price = $product->variants()->where('is_active', true)->min('price') ?? 0;
            $product->save();
        }
    }
}
