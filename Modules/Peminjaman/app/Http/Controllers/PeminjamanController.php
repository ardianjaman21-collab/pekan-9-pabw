<?php
 
namespace Modules\Peminjaman\Http\Controllers;
 
use App\Http\Controllers\Controller;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Modules\Peminjaman\Models\Peminjaman;
use Modules\Peminjaman\Http\Requests\StorePeminjamanRequest;
use Modules\Peminjaman\Http\Requests\UpdatePeminjamanRequest;
 
class PeminjamanController extends Controller
{
    public function index()
    {
        return Inertia::render('Peminjaman/Index');
    }
 
    public function data()
    {
        return response()->json([
            'data' => Peminjaman::latest()->get(),
        ]);
    }
 
    public function store(StorePeminjamanRequest $request)
    {
        $data = $request->safe()->except('berkas');
        $path = null;
 
        if ($request->hasFile('berkas')) {
            $path = $request->file('berkas')->store('peminjaman', 'public');
            $data['file_path'] = $path;
        }
 
        try {
            $item = Peminjaman::create($data);
        } catch (\Throwable $e) {
            if ($path) Storage::disk('public')->delete($path);
            throw $e;
        }
 
        return response()->json([
            'message' => 'Data peminjaman berhasil ditambahkan.',
            'item' => $item,
        ], 201);
    }
 
    public function show(Peminjaman $peminjaman)
    {
        return response()->json($peminjaman);
    }
 
    public function update(UpdatePeminjamanRequest $request, Peminjaman $peminjaman)
    {
        $data = $request->safe()->except('berkas');
        $newPath = null;
        $oldPath = $peminjaman->file_path;
 
        if ($request->hasFile('berkas')) {
            $newPath = $request->file('berkas')->store('peminjaman', 'public');
            $data['file_path'] = $newPath;
        }
 
        try {
            $peminjaman->update($data);
        } catch (\Throwable $e) {
            if ($newPath) Storage::disk('public')->delete($newPath);
            throw $e;
        }
 
        if ($newPath && $oldPath) {
            Storage::disk('public')->delete($oldPath);
        }
 
        return response()->json([
            'message' => 'Data peminjaman berhasil diperbarui.',
            'item' => $peminjaman->fresh(),
        ]);
    }
 
    public function destroy(Peminjaman $peminjaman)
    {
        $path = $peminjaman->file_path;
        $peminjaman->delete();
 
        if ($path) Storage::disk('public')->delete($path);
 
        return response()->json([
            'message' => 'Data peminjaman berhasil dihapus.',
        ]);
    }
}
