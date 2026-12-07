<?php
 
namespace Modules\UserManagement\Http\Controllers;
 
use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Inertia\Inertia;
use Modules\UserManagement\Http\Requests\StoreUserRequest;
use Modules\UserManagement\Http\Requests\UpdateUserRequest;
 
class UserManagementController extends Controller
{
    public function index()
    {
        return Inertia::render('UserManagement/Index', [
            'users' => User::query()->latest()->paginate(10),
        ]);
    }
 
    public function create()
    {
        return Inertia::render('UserManagement/Create');
    }
 
    public function store(StoreUserRequest $request)
    {
        $data = $request->validated();
        $data['password'] = Hash::make($data['password']);
        User::create($data);
 
        return redirect()->route('usermanagement.index')
            ->with('success', 'Pengguna berhasil ditambahkan.');
    }
 
    public function edit(User $user)
    {
        return Inertia::render('UserManagement/Edit', [
            'user' => $user->only(['id', 'name', 'email', 'role']),
        ]);
    }
 
    public function update(UpdateUserRequest $request, User $user)
    {
        $data = $request->validated();
 
        if ($request->user()->id === $user->id && $data['role'] !== 'admin') {
            return back()->withErrors([
                'role' => 'Anda tidak dapat menurunkan role akun sendiri.',
            ])->withInput();
        }
 
        if (!empty($data['password'])) {
            $data['password'] = Hash::make($data['password']);
        } else {
            unset($data['password']);
        }
 
        $user->update($data);
 
        return redirect()->route('usermanagement.index')
            ->with('success', 'Pengguna berhasil diperbarui.');
    }
 
    public function destroy(Request $request, User $user)
    {
        if ($request->user()->id === $user->id) {
            return back()->with('error', 'Anda tidak dapat menghapus akun sendiri.');
        }
 
        $user->delete();
 
        return redirect()->route('usermanagement.index')
            ->with('success', 'Pengguna berhasil dihapus.');
    }
}
