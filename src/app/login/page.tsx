'use client';

import React, {useEffect, useRef, useState} from 'react';
import {
    Box,
    Container,
    TextField,
    Button,
    Typography,
    Paper,
    InputAdornment,
} from '@mui/material';
import {Mail, Lock, LogIn} from 'lucide-react';
import Image from 'next/image';
import {useRouter} from 'next/navigation';
import {API_BASE_URL} from '../../lib/api';

export default function Home() {
    const emailRef = useRef<HTMLInputElement>(null);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [erro, setErro] = useState('');
    const router = useRouter();

    useEffect(() => {
        emailRef.current?.focus();
    }, []);

    const handleSubmit = async (event: React.FormEvent) => {
        event.preventDefault();
        setErro('');

        try {
            const response = await fetch(`${API_BASE_URL}/login`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Accept: 'application/json',
                },
                body: JSON.stringify({email, password}),
            });

            const result = await response.json();

            if (!response.ok) {
                setErro(result.message || 'Erro ao realizar login');
                return;
            }
            console.log("Grava token:", result.access_token);
            // Armazena o token
            localStorage.setItem('token', result.access_token);

            // Redireciona para a página protegida
            router.push('/dashboard');
        } catch (error) {
            console.error('Erro no login:', error);
            setErro('Erro de rede ou servidor.');
        }
    };

    return (
        <Container maxWidth="xs">
            <Paper elevation={3} sx={{padding: 4, mt: 8, borderRadius: 3}}>
                <Box display="flex" flexDirection="column" alignItems="center">
                    <Image src="/assets/logo192.png" alt="Logo" width={80} height={80} style={{marginBottom: 16}}/>

                    <Typography component="h1" variant="h5" gutterBottom>
                        Entrar
                    </Typography>

                    <Box component="form" onSubmit={handleSubmit} noValidate sx={{mt: 1, width: '100%'}}>
                        <TextField
                            inputRef={emailRef}
                            margin="normal"
                            required
                            fullWidth
                            id="email"
                            label="Email"
                            name="email"
                            autoComplete="off"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            InputProps={{
                                startAdornment: (
                                    <InputAdornment position="start">
                                        <Mail size={18}/>
                                    </InputAdornment>
                                ),
                            }}
                        />

                        <TextField
                            margin="normal"
                            required
                            fullWidth
                            name="password"
                            label="Senha"
                            type="password"
                            id="password"
                            autoComplete="current-password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            InputProps={{
                                startAdornment: (
                                    <InputAdornment position="start">
                                        <Lock size={18}/>
                                    </InputAdornment>
                                ),
                            }}
                        />

                        {erro && (
                            <Typography variant="body2" color="error" sx={{mt: 1}}>
                                {erro}
                            </Typography>
                        )}

                        <Button
                            type="submit"
                            fullWidth
                            variant="contained"
                            startIcon={<LogIn size={18}/>}
                            sx={{mt: 3, mb: 2}}
                        >
                            Entrar
                        </Button>
                    </Box>
                </Box>
            </Paper>
        </Container>
    );
}
