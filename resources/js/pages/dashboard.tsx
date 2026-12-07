import { Head } from '@inertiajs/react';
import SipustakaLayout from '@/layouts/sipustaka-layout';
 
export default function Dashboard() {
    return (
        <SipustakaLayout>
            <Head title="Dashboard" />
            <div className="rounded-xl bg-white p-8 shadow">
                <h1 className="text-2xl font-bold text-stone-800">Dashboard SiPustaka9</h1>
                <p className="mt-2 text-stone-600">
                    Selamat datang di sistem informasi perpustakaan kampus.
                </p>
            </div>
        </SipustakaLayout>
    );
}
