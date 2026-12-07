import type { FormEvent } from 'react'; import { useState } from 'react';
import { Head, Link, router, useForm } from '@inertiajs/react';
import SipustakaLayout from '@/layouts/sipustaka-layout';
 
type Buku = {
    id: number; judul: string; penulis: string; penerbit: string;
    tahun_terbit: number; stok: number;
};
type Paginated<T> = {
    data: T[];
    links: { url: string | null; label: string; active: boolean }[];
};
type Props = {
    bukus: Paginated<Buku>;
    filters: { search?: string };
    isAdmin: boolean;
};
 
export default function Index({ bukus, filters, isAdmin }: Props) {
    const [editing, setEditing] = useState<Buku | null>(null);
    const [search, setSearch] = useState(filters.search ?? '');
    const [showForm, setShowForm] = useState(false);
 
    const { data, setData, post, put, processing, errors, reset } = useForm({
        judul: '', penulis: '', penerbit: '',
        tahun_terbit: new Date().getFullYear(), stok: 0,
    });
 
    function openCreate() {
        setEditing(null);
        reset();
        setShowForm(true);
    }
 
    function openEdit(item: Buku) {
        setEditing(item);
        setData({
            judul: item.judul, penulis: item.penulis,
            penerbit: item.penerbit, tahun_terbit: item.tahun_terbit,
            stok: item.stok,
        });
        setShowForm(true);
    }
 
    function submit(event: FormEvent) {
        event.preventDefault();
        const options = {
            onSuccess: () => {
                setShowForm(false);
                setEditing(null);
                reset();
            },
        };
        if (editing) put(`/buku/${editing.id}`, options);
        else post('/buku', options);
    }
 
    function remove(item: Buku) {
        if (confirm(`Hapus buku "${item.judul}"?`)) {
            router.delete(`/buku/${item.id}`);
        }
    }
 
    function searchSubmit(event: FormEvent) {
        event.preventDefault();
        router.get('/buku', { search }, { preserveState: true, replace: true });
    }
 
    return (
        <SipustakaLayout>
            <Head title="Data Buku" />
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <div><h1 className="text-2xl font-bold">Data Buku</h1><p className="text-sm text-stone-500">Koleksi perpustakaan kampus.</p></div>
                {isAdmin && <button onClick={openCreate} className="rounded bg-amber-900 px-4 py-2 text-white">Tambah Buku</button>}
            </div>
 
            <form onSubmit={searchSubmit} className="mb-4 flex gap-2">
                <input value={search} onChange={e => setSearch(e.target.value)}
                    className="w-full max-w-md rounded border p-2" placeholder="Cari judul, penulis, penerbit" />
                <button className="rounded border px-4">Cari</button>
                <Link href="/buku" className="rounded border px-4 py-2">Reset</Link>
            </form>
 
            <div className="overflow-x-auto rounded bg-white shadow">
                <table className="w-full text-left text-sm">
                    <thead className="bg-amber-950 text-white"><tr>
                        <th className="p-3">Judul</th><th className="p-3">Penulis</th><th className="p-3">Penerbit</th>
                        <th className="p-3">Tahun</th><th className="p-3">Stok</th>{isAdmin && <th className="p-3">Aksi</th>}
                    </tr></thead>
                    <tbody>
                        {bukus.data.map(item => <tr key={item.id} className="border-b">
                            <td className="p-3">{item.judul}</td><td className="p-3">{item.penulis}</td>
                            <td className="p-3">{item.penerbit}</td><td className="p-3">{item.tahun_terbit}</td><td className="p-3">{item.stok}</td>
                            {isAdmin && <td className="space-x-2 p-3">
                                <button onClick={() => openEdit(item)} className="rounded bg-yellow-500 px-3 py-1">Edit</button>
                                <button onClick={() => remove(item)} className="rounded bg-red-600 px-3 py-1 text-white">Hapus</button>
                            </td>}
                        </tr>)}
                        {bukus.data.length === 0 && <tr><td colSpan={isAdmin ? 6 : 5} className="p-5 text-center">Data buku belum tersedia.</td></tr>}
                    </tbody>
                </table>
            </div>
 
            <div className="mt-4 flex flex-wrap gap-2">
                {bukus.links.map((link, i) => <button key={i} disabled={!link.url}
                    onClick={() => link.url && router.visit(link.url)}
                    dangerouslySetInnerHTML={{ __html: link.label }}
                    className={`rounded border px-3 py-1 ${link.active ? 'bg-amber-900 text-white' : 'bg-white'}`} />)}
            </div>
 
            {showForm && isAdmin && <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
                <form onSubmit={submit} className="w-full max-w-lg rounded-xl bg-white p-6 shadow-xl">
                    <h2 className="mb-4 text-xl font-bold">{editing ? 'Edit Buku' : 'Tambah Buku'}</h2>
                    {([
                        ['judul', 'Judul'], ['penulis', 'Penulis'], ['penerbit', 'Penerbit'],
                        ['tahun_terbit', 'Tahun Terbit'], ['stok', 'Stok'],
                    ] as const).map(([field, label]) => <div className="mb-3" key={field}>
                        <label className="mb-1 block text-sm">{label}</label>
                        <input className="w-full rounded border p-2"
                            type={field === 'tahun_terbit' || field === 'stok' ? 'number' : 'text'}
                            value={data[field]}
                            onChange={e => setData(field, field === 'tahun_terbit' || field === 'stok' ? Number(e.target.value) : e.target.value)} />
                        {errors[field] && <p className="text-sm text-red-600">{errors[field]}</p>}
                    </div>)}
                    <div className="flex justify-end gap-2">
                        <button type="button" onClick={() => setShowForm(false)} className="rounded border px-4 py-2">Batal</button>
                        <button disabled={processing} className="rounded bg-amber-900 px-4 py-2 text-white">Simpan</button>
                    </div>
                </form>
            </div>}
        </SipustakaLayout>
    );
}
