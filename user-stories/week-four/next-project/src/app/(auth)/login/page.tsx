"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
        const [formData, setFormData] = useState({email: '', password: ''});
        const [loading, setLoading] = useState(false);
        const router = useRouter();

        const handleSubmit = async (e: React.FormEvent) => {
            e.preventDefault();
            setLoading(true);

            try {
                const response = await fetch('/api/auth/login', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(formData),
                    // include credentials to ensure cookies from same-origin responses are set
                    credentials: 'include'
                });

                const data = await response.json();
                console.log('[login] response status', response.status, 'data', data);

                if (response.ok) {
                    // Navegar al dashboard. No llamamos a router.refresh() inmediatamente, puede interferir.
                    router.push('/dashboard');
                } else {
                    alert(data.error || 'Error al iniciar sesión');
                }
            } catch (error) {
                alert('Error al iniciar sesión');
            } finally {
                setLoading(false);
            }
        };

    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-[#f9fafb] px-4">
            <div className="w-full max-w-[400px] bg-white p-10 rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100">

                <div className="text-center mb-10">
                    <h1 className="text-2xl font-bold tracking-tight text-slate-900">Bienvenido</h1>
                    <p className="text-slate-500 mt-2 text-sm">Ingresa tus credenciales para continuar</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5 ml-1">Email</label>
                        <input
                            type="email"
                            required
                            placeholder="correo@ejemplo.com"
                            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all text-slate-700 text-sm"
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        />
                    </div>

                    <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5 ml-1">Contraseña</label>
                        <input
                            type="password"
                            required
                            placeholder="••••••••"
                            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all text-slate-700 text-sm"
                            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-slate-900 hover:bg-slate-800 disabled:bg-slate-400 text-white font-medium py-3 rounded-xl transition-all duration-200 shadow-sm active:scale-[0.98] mt-2 text-sm"
                    >
                        {loading ? "Cargando..." : "Entrar"}
                    </button>
                </form>

                <div className="mt-8 pt-6 border-t border-slate-100 text-center">
                    <p className="text-sm text-slate-500">
                        ¿No tienes cuenta?{" "}
                        <Link href="/signup" className="text-blue-600 hover:text-blue-700 font-semibold transition-colors">Regístrate</Link>
                    </p>
                </div>
            </div>
        </div>
    );

}