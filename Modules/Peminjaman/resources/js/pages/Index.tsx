import type { FormEvent } from 'react'; import { useEffect, useState } from 'react';
import { Head } from '@inertiajs/react';
import SipustakaLayout from '/resources/js/layouts/sipustaka-layout';

type Item = {
    id: number; nama_peminjam: string; judul_buku: string;
    tanggal_pinjam: string; tanggal_kembali: string | null;
    status: 'Dipinjam' | 'Dikembalikan'; file_path: string | null;
};
type FormState = {
    nama_peminjam: string; judul_buku: string;
    tanggal_pinjam: string; tanggal_kembali: string;
    status: 'Dipinjam' | 'Dikembalikan'; berkas: File | null;
};
const emptyForm: FormState = {
    nama_peminjam: '', judul_buku: '', tanggal_pinjam: '',
    tanggal_kembali: '', status: 'Dipinjam', berkas: null,
};
 
export default function Index() {
    const [items, setItems] = useState<Item[]>([]);
    const [form, setForm] = useState<FormState>(emptyForm);
    const [editingId, setEditingId] = useState<number | null>(null);
    const [showForm, setShowForm] = useState(false);
    const [errors, setErrors] = useState<Record<string, string[]>>({});
    const [message, setMessage] = useState('');
    const [loading, setLoading] = useState(false);
 
    const csrf = document.querySelector<HTMLMetaElement>('meta[name="csrf-token"]')?.content ?? '';
    const headers = { Accept: 'application/json', 'X-CSRF-TOKEN': csrf };
 
    async function loadData() {
        const response = await fetch('/peminjaman/data', {
            headers: { Accept: 'application/json' },
        });
        if (!response.ok) throw new Error('Gagal mengambil data peminjaman.');
        const result = await response.json();
        setItems(result.data);
    }
 
    useEffect(() => {
        loadData().catch(error => setMessage(error.message));
    }, []);
 
    function openCreate() {
        setEditingId(null);
        setForm(emptyForm);
        setErrors({});
        setShowForm(true);
    }
 
    async function openEdit(id: number) {
        const response = await fetch(`/peminjaman/${id}`, {
            headers: { Accept: 'application/json' },
        });
        if (!response.ok) {
            setMessage('Data tidak ditemukan.');
            return;
        }
        const item: Item = await response.json();
        setEditingId(id);
        setForm({
            nama_peminjam: item.nama_peminjam,
            judul_buku: item.judul_buku,
            tanggal_pinjam: item.tanggal_pinjam,
            tanggal_kembali: item.tanggal_kembali ?? '',
            status: item.status,
            berkas: null,
        });
        setErrors({});
        setShowForm(true);
    }
 
    function changeField<K extends keyof FormState>(key: K, value: FormState[K]) {
        setForm(current => ({ ...current, [key]: value }));
    }
 
    async function submit(event: FormEvent) {
        event.preventDefault();
        setLoading(true);
        setErrors({});
        setMessage('');
 
        const body = new FormData();
        body.append('nama_peminjam', form.nama_peminjam);
        body.append('judul_buku', form.judul_buku);
        body.append('tanggal_pinjam', form.tanggal_pinjam);
        body.append('tanggal_kembali', form.tanggal_kembali);
        body.append('status', form.status);
        if (form.berkas) body.append('berkas', form.berkas);
        if (editingId) body.append('_method', 'PUT');
 
        const url = editingId ? `/peminjaman/${editingId}` : '/peminjaman';
 
        try {
            const response = await fetch(url, { method: 'POST', headers, body });
            const result = await response.json();
 
            if (response.status === 422) {
                setErrors(result.errors ?? {});
                return;
            }
            if (!response.ok) {
                setMessage(result.message ?? `Terjadi kesalahan (${response.status}).`);
                return;
            }
 
            setMessage(result.message);
            setShowForm(false);
            setForm(emptyForm);
            setEditingId(null);
            await loadData();
        } catch {
            setMessage('Tidak dapat terhubung ke server.');
        } finally {
            setLoading(false);
        }
    }
 
    async function removeItem(id: number) {
        if (!confirm('Yakin ingin menghapus data peminjaman ini?')) return;
        const response = await fetch(`/peminjaman/${id}`, {
            method: 'DELETE', headers,
        });
        const result = await response.json();
        if (!response.ok) {
            setMessage(result.message ?? 'Gagal menghapus data.');
            return;
        }
        setMessage(result.message);
        await loadData();
    }
 
    function fieldError(name: string) {
        return errors[name]?.[0]
            ? <p className="mt-1 text-sm text-red-600">{errors[name][0]}</p>
            : null;
    }
 
    return (
        <SipustakaLayout>
            <Head title="Peminjaman" />
            <div className="mb-5 flex items-center justify-between">
                <div><h1 className="text-2xl font-bold">Data Peminjaman</h1><p className="text-sm text-stone-500">Kelola transaksi peminjaman.</p></div>
                <button onClick={openCreate} className="rounded bg-amber-900 px-4 py-2 text-white">Tambah Peminjaman</button>
            </div>
 
            {message && <div className="mb-4 rounded bg-amber-100 p-3">{message}</div>}
 
            <div className="overflow-x-auto rounded bg-white shadow">
                <table className="w-full text-left text-sm">
                    <thead className="bg-amber-950 text-white"><tr>
                        <th className="p-3">Peminjam</th><th className="p-3">Judul</th>
                        <th className="p-3">Tgl Pinjam</th><th className="p-3">Tgl Kembali</th>
                        <th className="p-3">Status</th><th className="p-3">Berkas</th><th className="p-3">Aksi</th>
                    </tr></thead>
                    <tbody>
                        {items.map(item => <tr key={item.id} className="border-b">
                            <td className="p-3">{item.nama_peminjam}</td><td className="p-3">{item.judul_buku}</td>
                            <td className="p-3">{item.tanggal_pinjam}</td><td className="p-3">{item.tanggal_kembali ?? '-'}</td>
                            <td className="p-3">{item.status}</td>
                            <td className="p-3">{item.file_path
                                ? <a target="_blank" rel="noreferrer" className="text-blue-700 underline" href={`/storage/${item.file_path}`}>Lihat berkas</a>
                                : '-'}</td>
                            <td className="space-x-2 whitespace-nowrap p-3">
                                <button onClick={() => openEdit(item.id)} className="rounded bg-yellow-500 px-2 py-1">Edit</button>
                                <button onClick={() => removeItem(item.id)} className="rounded bg-red-600 px-2 py-1 text-white">Hapus</button>
                            </td>
                        </tr>)}
                        {items.length === 0 && <tr><td colSpan={7} className="p-5 text-center">Belum ada data.</td></tr>}
                    </tbody>
                </table>
            </div>
 
            {showForm && <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
                <form onSubmit={submit} className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-xl bg-white p-6">
                    <h2 className="mb-4 text-xl font-bold">{editingId ? 'Edit Peminjaman' : 'Tambah Peminjaman'}</h2>
                    {([
                        ['nama_peminjam', 'Nama Peminjam'],
                        ['judul_buku', 'Judul Buku'],
                        ['tanggal_pinjam', 'Tanggal Pinjam'],
                        ['tanggal_kembali', 'Tanggal Kembali'],
                    ] as const).map(([key, label]) => <div className="mb-3" key={key}>
                        <label className="mb-1 block text-sm">{label}</label>
                        <input className="w-full rounded border p-2"
                            type={key.startsWith('tanggal') ? 'date' : 'text'}
                            value={form[key]} onChange={e => changeField(key, e.target.value)} />
                        {fieldError(key)}
                    </div>)}
                    <div className="mb-3">
                        <label>Status</label>
                        <select className="w-full rounded border p-2" value={form.status}
                            onChange={e => changeField('status', e.target.value as FormState['status'])}>
                            <option value="Dipinjam">Dipinjam</option>
                            <option value="Dikembalikan">Dikembalikan</option>
                        </select>
                        {fieldError('status')}
                    </div>
                    <div className="mb-4">
                        <label>Bukti peminjaman (JPG/PNG/PDF, maksimal 2 MB)</label>
                        <input className="w-full rounded border p-2" type="file"
                            accept=".jpg,.jpeg,.png,.pdf"
                            onChange={e => changeField('berkas', e.target.files?.[0] ?? null)} />
                        {fieldError('berkas')}
                    </div>
                    <div className="flex justify-end gap-2">
                        <button type="button" onClick={() => setShowForm(false)} className="rounded border px-4 py-2">Batal</button>
                        <button disabled={loading} className="rounded bg-amber-900 px-4 py-2 text-white">{loading ? 'Menyimpan...' : 'Simpan'}</button>
                    </div>
                </form>
            </div>}
        </SipustakaLayout>
    );
}
