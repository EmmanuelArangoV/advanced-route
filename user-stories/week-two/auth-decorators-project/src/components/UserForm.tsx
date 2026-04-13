import React, { useState } from 'react';
import { userStore } from '../utils/UserStore';

export const UserForm: React.FC = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');

    const handleCreate = (e: React.FormEvent) => {
        e.preventDefault();

        const newUser = {
            id: crypto.randomUUID(),
            fullName: name,
            email: email
        };

        // El decorador @WithUserMetadata hará su magia aquí
        userStore.create(newUser as any);

        console.table(userStore.list());

        setName('');
        setEmail('');
        alert("Usuario creado. Revisa los metadatos en la consola.");
    };

    return (
        <div className="admin-panel">
            <h3>Gestión de Usuarios</h3>
            <form onSubmit={handleCreate} className="form-group-inline">
                <input
                    type="text"
                    placeholder="Nombre completo"
                    className="admin-input"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                />
                <input
                    type="email"
                    placeholder="Correo electrónico"
                    className="admin-input"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />
                <button type="submit" className="p-card-button">
                    Crear y Decorar
                </button>
            </form>
            <p className="helper-text">
                * El decorador de TypeScript añade automáticamente el rol y la fecha de creación.
            </p>
        </div>
    );
};