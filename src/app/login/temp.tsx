'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { login, fetchUser } from '../../services/auth';

export default function LoginPage() {
    const router = useRouter();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const { access_token } = await login(email, password);
            localStorage.setItem('token', access_token);

            const user = await fetchUser(access_token);
            console.log('Usuário logado:', user);

            router.push('/dashboard');
        } catch (err) {
            setError('Credenciais inválidas');
        }
    };

    return (
        <div style={{ maxWidth: 400, margin: 'auto', paddingTop: '5rem' }}>
            <h2>Login</h2>
            {error && <p style={{ color: 'red' }}>{error}</p>}
            <form onSubmit={handleLogin}>
                <input
                    type="email"
                    placeholder="E-mail"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    required
                /><br />
                <input
                    type="password"
                    placeholder="Senha"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    required
                /><br />
                <button type="submit">Entrar</button>
            </form>
        </div>
    );
}
