'use client';

import React from 'react';
import { Box, IconButton } from '@mui/material';
import {
    Home,
    Users,
    Building2,
    Briefcase,
    User,
} from 'lucide-react';
import { useRouter } from 'next/navigation';

const navItems = [
    { icon: <Home />, label: 'Cadastro', path: '/cadastro' },
    //{ icon: <Users />, label: 'Lista', path: '/lista' },
    // { icon: <Building2 />, label: 'Departamento', path: '/departamento' },
    // { icon: <Briefcase />, label: 'Administrativo', path: '/administrativo' },
    { icon: <User />, label: 'Perfil', path: '/perfil' },
];

export default function BottomNavBar() {
    const router = useRouter();

    return (
        <Box
            position="fixed"
            bottom={0}
            left={0}
            right={0}
            bgcolor="white"
            display="flex"
            justifyContent="space-around"
            alignItems="center"
            boxShadow="0 -2px 5px rgba(0,0,0,0.1)"
            height="60px"
            zIndex={1000}
        >
            {navItems.map(({ icon, label, path }) => (
                <IconButton
                    key={label}
                    onClick={() => router.push(path)}
                    sx={{ display: 'flex', flexDirection: 'column', color: 'black' }}
                >
                    {icon}
                    <span style={{ fontSize: '10px' }}>{label}</span>
                </IconButton>
            ))}
        </Box>
    );
}
