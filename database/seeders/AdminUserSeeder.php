<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\User;
use Illuminate\Support\Facades\Hash;

class AdminUserSeeder extends Seeder
{
    public function run(): void
    {
        $user = User::where('email', 'admin@nexmart.com')->first();
        if ($user) {
            $user->password = Hash::make('password123');
            $user->save();
            $this->command->info('Admin password reset successful!');
        } else {
            User::create([
                'name' => 'Super Admin',
                'email' => 'admin@nexmart.com',
                'password' => Hash::make('password123'),
                'role' => 'super_admin',
            ]);
            $this->command->info('Admin user created successfully!');
        }
    }
}
