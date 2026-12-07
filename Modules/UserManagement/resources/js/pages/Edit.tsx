import type { FormEvent } from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import SipustakaLayout from '@/layouts/sipustaka-layout';
 
type User = { id: number; name: string; email: string; role: 'admin' | 'user' };
 
export default function Edit({ user }: { user: User }) {
    const { data, setData, put, processing, errors } = useForm({
        name: user.name, email: user.email, password: '',
        password_confirmation: '', role: user.role,
    });
 
    function submit(e: FormEvent) {
        e.preventDefault();
        put(`/kelola-user/${user.id}`);
    }
 
    return (
        <SipustakaLayout>
            <Head title="Edit User" />
            <h1 className="mb-5 text-2xl font-bold">Edit Pengguna</h1>
            <form onSubmit={submit} className="max-w-xl rounded bg-white p-6 shadow">
                <div className="mb-3"><label>Nama</label>
                    <input className="w-full rounded border p-2" value={data.name} onChange={e => setData('name', e.target.value)} />
                    {errors.name && <p className="text-sm text-red-600">{errors.name}</p>}
                </div>
                <div className="mb-3"><label>Email</label>
                    <input className="w-full rounded border p-2" value={data.email} onChange={e => setData('email', e.target.value)} />
                    {errors.email && <p className="text-sm text-red-600">{errors.email}</p>}
                </div>
                <div className="mb-3"><label>Password baru (kosongkan jika tidak diganti)</label>
                    <input type="password" className="w-full rounded border p-2" value={data.password} onChange={e => setData('password', e.target.value)} />
                    {errors.password && <p className="text-sm text-red-600">{errors.password}</p>}
                </div>
                <div className="mb-3"><label>Konfirmasi password</label>
                    <input type="password" className="w-full rounded border p-2" value={data.password_confirmation} onChange={e => setData('password_confirmation', e.target.value)} />
                </div>
                <div className="mb-4"><label>Role</label>
                    <select className="w-full rounded border p-2" value={data.role} onChange={e => setData('role', e.target.value as 'admin' | 'user')}>
                        <option value="user">User</option><option value="admin">Admin</option>
                    </select>
                    {errors.role && <p className="text-sm text-red-600">{errors.role}</p>}
                </div>
                <button disabled={processing} className="rounded bg-amber-900 px-4 py-2 text-white">Simpan Perubahan</button>
                <Link href="/kelola-user" className="ml-2 rounded border px-4 py-2">Kembali</Link>
            </form>
        </SipustakaLayout>
    );
}
