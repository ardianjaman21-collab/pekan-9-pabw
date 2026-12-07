import type { PropsWithChildren } from 'react';
import { Link, usePage } from '@inertiajs/react';
 
type SharedProps = {
    auth: {
        user: {
            id: number;
            name: string;
            email: string;
            role: 'admin' | 'user';
        } | null;
    };
    permissions: { isAdmin: boolean };
    flash: {
        success?: string | null;
        error?: string | null;
    };
};
 
export default function SipustakaLayout({ children }: PropsWithChildren) {
    // ✅ Tambahkan 'flash' di sini
    const { auth, permissions, flash } = usePage<SharedProps>().props;
 
    return (
        <div className="min-h-screen bg-stone-100 md:flex">
            <aside className="w-full bg-amber-950 p-5 text-white md:min-h-screen md:w-64">
                <h1 className="mb-1 text-2xl font-bold">SiPustaka9</h1>
                <p className="mb-8 text-sm text-amber-200">Perpustakaan Kampus</p>
                <nav className="flex flex-col gap-2">
                    <Link className="rounded px-3 py-2 hover:bg-amber-900" href="/dashboard">Dashboard</Link>
                    <Link className="rounded px-3 py-2 hover:bg-amber-900" href="/buku">Data Buku</Link>
                    <Link className="rounded px-3 py-2 hover:bg-amber-900" href="/peminjaman">Peminjaman</Link>
                    {permissions.isAdmin && (
                        <Link className="rounded px-3 py-2 hover:bg-amber-900" href="/kelola-user">Kelola User</Link>
                    )}
                </nav>
                <div className="mt-8 border-t border-amber-800 pt-4 text-sm">
                    <p>{auth.user?.name}</p>
                    <p className="text-amber-200">{auth.user?.role}</p>
                    <Link href="/logout" method="post" as="button"
                        className="mt-3 rounded bg-white px-3 py-2 text-amber-950">Logout</Link>
                </div>
            </aside>
            <main className="min-w-0 flex-1 p-5 md:p-8">
                {/* ✅ Tampilkan pesan flash di sini */}
                {flash.success && (
                    <div className="mb-4 rounded bg-green-100 p-3 text-green-800">
                        {flash.success}
                    </div>
                )}
                {flash.error && (
                    <div className="mb-4 rounded bg-red-100 p-3 text-red-800">
                        {flash.error}
                    </div>
                )}
                {children}
            </main>
        </div>
    );
}
