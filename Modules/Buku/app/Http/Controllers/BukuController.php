<?php
 
namespace Modules\Buku\Http\Controllers;
 
use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Modules\Buku\Models\Buku;
use Modules\Buku\Http\Requests\StoreBukuRequest;
use Modules\Buku\Http\Requests\UpdateBukuRequest;
 
class BukuController extends Controller
{
    public function index(Request $request)
    {
        $bukus = Buku::query()
            ->when($request->filled('search'), function ($query) use ($request) {
                $keyword = $request->string('search')->toString();
                $query->where(function ($sub) use ($keyword) {
                    $sub->where('judul', 'like', "%{$keyword}%")
                        ->orWhere('penulis', 'like', "%{$keyword}%")
                        ->orWhere('penerbit', 'like', "%{$keyword}%");
                });
            })
            ->latest()
            ->paginate(8)
            ->withQueryString();
 
        return Inertia::render('Buku/Index', [
            'bukus' => $bukus,
            'filters' => ['search' => $request->search],
            'isAdmin' => $request->user()->role === 'admin',
        ]);
    }
 
    public function store(StoreBukuRequest $request)
    {
        Buku::create($request->validated());
 
        return redirect()->route('buku.index')
            ->with('success', 'Buku berhasil ditambahkan.');
    }
 
    public function update(UpdateBukuRequest $request, Buku $buku)
    {
        $buku->update($request->validated());
 
        return redirect()->route('buku.index')
            ->with('success', 'Buku berhasil diperbarui.');
    }
 
    public function destroy(Request $request, Buku $buku)
    {
        abort_unless($request->user()->role === 'admin', 403);
        $buku->delete();
 
        return redirect()->route('buku.index')
            ->with('success', 'Buku berhasil dihapus.');
    }
}
