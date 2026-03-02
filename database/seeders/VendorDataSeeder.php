<?php

namespace Database\Seeders;

use App\Models\User;
use App\Models\Vendor;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;

class VendorDataSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Create a default vendor user
        $user = User::updateOrCreate(
            ['email' => 'vendor@maxmart.com'],
            [
                'name' => 'Elite Vendor',
                'password' => Hash::make('password123'),
            ]
        );

        // Create the vendor profile
        Vendor::updateOrCreate(
            ['user_id' => $user->id],
            [
                'shop_name' => 'MaxMart Elite Shop',
                'slug' => Str::slug('MaxMart Elite Shop'),
                'description' => 'A premium shop for elite products.',
                'phone' => '1234567890',
                'address' => 'Vendor Street, Commerce City',
                'status' => 'active',
            ]
        );

        $this->command->info('Vendor created successfully!');
        $this->command->info('Email: vendor@maxmart.com');
        $this->command->info('Password: password123');
    }
}
