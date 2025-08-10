// services/auth.ts
import { API_BASE_URL } from '../lib/api';

export async function login(email: string, password: string) {
    const res = await fetch(`${API_BASE_URL}/login/`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json'
        },
        body: JSON.stringify({ email, password })
    });

    if (!res.ok) {
        throw new Error('Falha no login');
    }

    return res.json();
}

export async function fetchUser(token: string) {
    const res = await fetch(`${API_BASE_URL}/me`, {
        method: 'GET',
        headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json',
            Accept: 'application/json'
        }
    });

    if (!res.ok) throw new Error('Erro ao buscar usuário');

    return res.json();
}
