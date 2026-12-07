import type { FormEvent } from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import SipustakaLayout from '@/layouts/sipustaka-layout';
 
export default function Create() {
    const { data, setData, post, processing, errors } = useForm({
        name: '', email: '', password: '',
        password_confirmation: '', role: 'user',
    });
 
    function submit(e: FormEvent) {
        e.preventDefault();
        post('/kelola-user');
    }
 
    return (
        <SipustakaLayout>
            <Head title="Tambah User" />
            <h1 className="mb-5 text-2xl font-bold">Tambah Pengguna</h1>
            <form onSubmit={submit} className="max-w-xl rounded bg-white p-6 shadow">
                {(['name', 'email', 'password', 'password_confirmation'] as const).map(field => (
                    <div className="mb-3" key={field}>
                        <label className="mb-1 block">{field === 'name' ? 'Nama' : field === 'email' ? 'Email' : field === 'password' ? 'Password' : 'Konfirmasi Password'}</label>
                        <input className="w-full rounded border p-2"
                            type={field.includes('password') ? 'password' : 'text'}
                            value={data[field]} onChange={e => setData(field, e.target.value)} />
                        {errors[field] && <p className="text-sm text-red-600">{errors[field]}</p>}
                    </div>
                ))}
                <div className="mb-4">
                    <label className="mb-1 block">Role</label>
                    <select className="w-full rounded border p-2" value={data.role}
                        onChange={e => setData('role', e.target.value)}>
                        <option value="user">User</option><option value="admin">Admin</option>
                    </select>
                    {errors.role && <p className="text-sm text-red-600">{errors.role}</p>}
                </div>
                <button disabled={processing} className="rounded bg-amber-900 px-4 py-2 text-white">Simpan</button>
                <Link href="/kelola-user" className="ml-2 rounded border px-4 py-2">Kembali</Link>
            </form>
        </SipustakaLayout>
    );
}
