'use client';

import React from 'react';
import { Typography, Paper } from '@mui/material';

export default function PaginaVazia() {
    return (
        <Paper elevation={3} sx={{ padding: 4, borderRadius: 3 }}>
            <Typography variant="h5">Administrativo</Typography>
            <Typography variant="body1">Você pode começar a construir seu conteúdo aqui.</Typography>
        </Paper>
    );
}
