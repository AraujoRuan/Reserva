'use client';

import React, { useEffect, useState } from 'react';
import { Box, CircularProgress } from '@mui/material';
import { useRouter } from 'next/navigation';
import { isAuthenticated } from '../../lib/auth';
import BottomNavBar from '../../components/BottomNavBar';

export default function InternalLayout({
                                           children,
                                       }: {
    children: React.ReactNode;
}) {
    const [authChecked, setAuthChecked] = useState(false);
    const router = useRouter();

    useEffect(() => {
        async function checkAuth() {
            const ok = await isAuthenticated();
            if (!ok) router.push('/login');
            else setAuthChecked(true);
        }

        checkAuth();
    }, [router]);

    if (!authChecked) {
        return (
            <Box minHeight="100vh" display="flex" justifyContent="center" alignItems="center">
                <CircularProgress />
            </Box>
        );
    }

    return (
        <Box
            minWidth="100wh"
            minHeight="100vh"
            paddingBottom="70px"
            padding="16px"
            boxSizing="border-box"
            bgcolor="#1a1f2e"
        >
            {children}
            <BottomNavBar />
        </Box>
    );
}
