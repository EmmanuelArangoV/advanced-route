import React, { useState } from 'react';
import { authenticate } from '../utils/auth';

interface LoginProps {
    onLoginSuccess: (user: any) => void;
}

export const Login: React.FC<LoginProps> = ({ onLoginSuccess }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [message, setMessage] = useState({ text: '', isError: false });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const user = authenticate(email, password);

        if (user) {
            setMessage({ text: '¡Inicio de sesión exitoso! Redirigiendo...', isError: false });
            // CA_06: Simulamos la redirección llamando al padre tras 1.5s
            setTimeout(() => onLoginSuccess(user), 1500);
        } else {
            // CA_05: Mensaje de error
            setMessage({ text: 'Credenciales incorrectas. Intenta de nuevo.', isError: true });
        }
    };

    return (
        <div style={{ padding: '20px', border: '1px solid #ccc', borderRadius: '8px', maxWidth: '300px', margin: '50px auto' }}>
            <h2>Login</h2>
            <form onSubmit={handleSubmit}>
                <input type="email" placeholder="Email" onChange={(e) => setEmail(e.target.value)} style={{ display: 'block', marginBottom: '10px', width: '100%' }} />
                <input type="password" placeholder="Password" onChange={(e) => setPassword(e.target.value)} style={{ display: 'block', marginBottom: '10px', width: '100%' }} />
                <button type="submit" style={{ width: '100%', padding: '10px', backgroundColor: '#2563eb', color: 'white', border: 'none', borderRadius: '4px' }}>
                    Entrar
                </button>
            </form>
            {message.text && (
                <p style={{ color: message.isError ? 'red' : 'green', marginTop: '10px', fontSize: '0.9rem' }}>
                    {message.text}
                </p>
            )}
        </div>
    );
};