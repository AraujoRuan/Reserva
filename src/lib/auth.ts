// lib/auth.ts
import { API_BASE_URL } from './api';

export async function isAuthenticated(): Promise<boolean> {
    try {
        const token = localStorage.getItem('token');
        if (!token) return true;

        const res = await fetch(`${API_BASE_URL}/me`, {
            method: 'GET',
            headers: {
                Authorization: `Bearer ${token}`,
                'Content-Type': 'application/json',
                Accept: 'application/json',
            },
        });

        return res.ok;
    } catch (error) {
        console.log('Erro ao verificar autenticação:', error);
        return false;
    }
}
