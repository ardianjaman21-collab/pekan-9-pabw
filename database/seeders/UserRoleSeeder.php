<?php
 
namespace Database\Seeders;
 
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;
 
class UserRoleSeeder extends Seeder
{
    public function run(): void
    {
        User::updateOrCreate(
            ['email' => 'admin@sipustaka9.test'],
            [
                'name' => 'Admin SiPustaka9',
                'password' => Hash::make('Admin12345'),
                'role' => 'admin',
            ]
        );
 
        User::updateOrCreate(
            ['email' => 'user@sipustaka9.test'],
            [
                'name' => 'Anggota SiPustaka9',
                'password' => Hash::make('User12345'),
                'role' => 'user',
            ]
        );
    }
}
