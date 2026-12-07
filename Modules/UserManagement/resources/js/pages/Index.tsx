import { Head, Link, router } from '@inertiajs/react';
import SipustakaLayout from '@/layouts/sipustaka-layout';
 
type User = { id: number; name: string; email: string; role: string };
type Props = {
    users: {
        data: User[];
        links: { url: string | null; label: string; active: boolean }[];
    };
};
 
export default function Index({ users }: Props) {
    function remove(user: User) {
        if (confirm(`Hapus akun ${user.name}?`)) {
            router.delete(`/kelola-user/${user.id}`);
        }
    }
 
    return (
        <SipustakaLayout>
            <Head title="Kelola User" />
            <div className="mb-5 flex justify-between">
                <h1 className="text-2xl font-bold">Kelola Pengguna</h1>
                <Link href="/kelola-user/create" className="rounded bg-amber-900 px-4 py-2 text-white">Tambah User</Link>
            </div>
            <div className="overflow-x-auto rounded bg-white shadow">
                <table className="w-full text-left text-sm">
                    <thead className="bg-amber-950 text-white"><tr>
                        <th className="p-3">Nama</th><th className="p-3">Email</th>
                        <th className="p-3">Role</th><th className="p-3">Aksi</th>
                    </tr></thead>
                    <tbody>
                        {users.data.map(user => <tr key={user.id} className="border-b">
                            <td className="p-3">{user.name}</td><td className="p-3">{user.email}</td>
                            <td className="p-3">{user.role}</td>
                            <td className="space-x-2 p-3">
                                <Link href={`/kelola-user/${user.id}/edit`} className="rounded bg-yellow-500 px-3 py-1">Edit</Link>
                                <button onClick={() => remove(user)} className="rounded bg-red-600 px-3 py-1 text-white">Hapus</button>
                            </td>
                        </tr>)}
                    </tbody>
                </table>
            </div>
            <div className="mt-4 flex gap-2">
                {users.links.map((link, i) => <button key={i} disabled={!link.url}
                    onClick={() => link.url && router.visit(link.url)}
                    dangerouslySetInnerHTML={{ __html: link.label }}
                    className={`rounded border px-3 py-1 ${link.active ? 'bg-amber-900 text-white' : 'bg-white'}`} />)}
            </div>
        </SipustakaLayout>
    );
}