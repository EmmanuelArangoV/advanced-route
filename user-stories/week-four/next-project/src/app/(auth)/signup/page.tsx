"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function SignupPage() {
      const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
      });

      const router = useRouter();
      const [loading, setLoading] = useState(false);
      const [error, setError] = useState<string | null>(null);

      const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (loading) return; // evitar envíos duplicados
        setError(null);
        setLoading(true);

        try {
          const response = await fetch('/api/auth/signup', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(formData),
          });

          if (response.ok) {
            // Registro correcto: redirigir
            router.push('/login');
            return;
          }

          // intentar leer el body de error
          const data = await response.json().catch(() => null);
          const msg = data?.error ?? 'Error al registrarse';
          setError(msg);
          console.error('[signup] error', msg, data);
        } catch (err) {
          console.error('[signup] fetch error', err);
          setError('Error de red o servidor');
        } finally {
          setLoading(false);
        }
      };

    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-[#f9fafb] px-4">
            {/* Tarjeta principal */}
            <div className="w-full max-w-[400px] bg-white p-10 rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100">

                <div className="text-center mb-10">
                    <h1 className="text-2xl font-bold tracking-tight text-slate-900">
                        Crea tu cuenta
                    </h1>
                    <p className="text-slate-500 mt-2 text-sm">
                        Ingresa tus datos para empezar
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5 ml-1">
                            Nombre completo
                        </label>
                        <input
                            type="text"
                            placeholder="Ej. Emmanuel Arango"
                            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all placeholder:text-slate-400 text-slate-700 text-sm"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        />
                    </div>

                    <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5 ml-1">
                            Email
                        </label>
                        <input
                            type="email"
                            placeholder="correo@ejemplo.com"
                            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all placeholder:text-slate-400 text-slate-700 text-sm"
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        />
                    </div>

                    <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5 ml-1">
                            Contraseña
                        </label>
                        <input
                            type="password"
                            placeholder="••••••••"
                            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all placeholder:text-slate-400 text-slate-700 text-sm"
                            value={formData.password}
                            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                        />
                    </div>

                    {error && (
                      <div className="text-red-600 text-sm mb-2">{error}</div>
                    )}

                    <button
                        type="submit"
                        disabled={loading}
                        className={`w-full ${loading ? 'opacity-60 cursor-not-allowed' : ''} bg-slate-900 hover:bg-slate-800 text-white font-medium py-3 rounded-xl transition-all duration-200 shadow-sm active:scale-[0.98] mt-2 text-sm`}
                    >
                        {loading ? 'Registrando...' : 'Registrarse'}
                    </button>
                </form>

                <div className="mt-8 pt-6 border-t border-slate-100 text-center">
                    <p className="text-sm text-slate-500">
                        ¿Ya tienes cuenta?{" "}
                        <Link href="/login" className="text-blue-600 hover:text-blue-700 font-semibold transition-colors">
                            Inicia sesión
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
}