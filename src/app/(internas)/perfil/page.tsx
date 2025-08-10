'use client';

import React, { useEffect, useState } from 'react';
import { Box, Paper, Typography, CircularProgress } from '@mui/material';
import { useRouter } from 'next/navigation';
import { isAuthenticated } from '../../../lib/auth';
import BottomNavBar from '../../../components/BottomNavBar';

type User = {
    id: number;
    name: string;
    email: string;
    created_at: string;
};

export default function PerfilPage() {
    const [authChecked, setAuthChecked] = useState(false);
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);
    const router = useRouter();

    useEffect(() => {
        async function fetchUserData() {
            const ok = await isAuthenticated();
            if (!ok) {
                router.push('/login');
                return;
            }

            setAuthChecked(true);

            try {
                const token = localStorage.getItem('token');
                const res = await fetch('http://192.168.15.22/api/me', {
                    headers: {
                        Authorization: `Bearer ${token}`,
                        Accept: 'application/json',
                    },
                });

                const data = await res.json();
                setUser(data);
            } catch (err) {
                console.error('Erro ao buscar dados do usuário:', err);
            } finally {
                setLoading(false);
            }
        }

        fetchUserData();
    }, [router]);

    if (!authChecked) return null;
    return (
        <Paper elevation={3} sx={{ padding: 4, borderRadius: 3 }}>
            <Typography variant="h5" gutterBottom>
                Perfil do Usuário
            </Typography>
            {loading ? (
                <CircularProgress />
            ) : user ? (
                <>
                    <Typography variant="body1"><strong>Nome:</strong> {user.name}</Typography>
                    <Typography variant="body1"><strong>Email:</strong> {user.email}</Typography>
                    <Typography variant="body1"><strong>Desde:</strong> {new Date(user.created_at).toLocaleDateString()}</Typography>
                </>
            ) : (
                <Typography variant="body2">Usuário não encontrado.</Typography>
            )}
        </Paper>
    );
}
