// app/client-redirector.tsx
'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { isAuthenticated } from '@/lib/auth';

export default function ClientRedirector() {
    const router = useRouter();

    useEffect(() => {
        async function checkAuth() {
            const ok = await isAuthenticated();
            router.push(ok ? '/cadastro' : '/lista');
        }

        checkAuth();
    }, [router]);

    return null;
}
