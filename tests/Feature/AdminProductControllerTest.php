<?php

namespace Tests\Feature;

use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Foundation\Testing\WithFaker;
use Tests\TestCase;
use App\Models\User;

class AdminProductControllerTest extends TestCase
{
    use RefreshDatabase;

    private $superAdmin;
    private $admin;
    private $user;

    protected function setUp(): void
    {
        parent::setUp();
        
        $this->superAdmin = User::factory()->create(['role' => 'super_admin']);
        $this->admin = User::factory()->create(['role' => 'admin']);
        $this->user = User::factory()->create(['role' => 'user']);
    }

    public function test_only_admins_can_access_products_list()
    {
        $response = $this->actingAs($this->user)->getJson('/api/v1/admin/products');
        $response->assertStatus(403);

        $response = $this->actingAs($this->admin)->getJson('/api/v1/admin/products');
        $response->assertStatus(200);
    }
}
