"use client";

import React, { useEffect, useState } from "react";
import { Input } from "../../ui/Input";
import { CreateIdeaInput, Idea } from "@/types/idea";

interface IdeaFormProps {
    // onSuccess puede recibir la idea actualizada (cuando se edita) o nothing cuando es creación
    onSuccess: (updated?: Idea | null) => void;
    initialData?: Idea | null; // Datos para editar una idea existente
}

export const IdeaForm: React.FC<IdeaFormProps> = ({ onSuccess, initialData }) => {
    const [formData, setFormData] = useState<CreateIdeaInput>({
        title: "",
        content: "",
        category: "Web",
        difficulty: 3,
        status: "draft",
    });

    // Si recibimos initialData desde el Dashboard, poblar el formulario
    useEffect(() => {
        if (initialData) {
            setFormData({
                title: initialData.title,
                content: initialData.content,
                category: initialData.category,
                difficulty: initialData.difficulty,
                status: initialData.status,
            });
        }
    }, [initialData]);

    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            // Si initialData está presente, estamos editando -> usar PUT al endpoint /api/dashboard/:id
            let res: Response;
            if (initialData && initialData.id) {
                console.debug('[IdeaForm] editing, sending PUT to', `/api/dashboard/${initialData.id}`, 'payload', formData);
                res = await fetch(`/api/dashboard/${initialData.id}`, {
                    method: 'PUT',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(formData),
                });
            } else {
                console.debug('[IdeaForm] creating new idea via POST', 'payload', formData);
                res = await fetch('/api/dashboard', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(formData),
                });
            }

            if (res.ok) {
                // Obtener respuesta JSON (tanto para creación como actualización devolvemos la idea)
                const data = await res.json().catch(() => ({}));
                const updatedIdea: Idea | undefined = data?.idea;

                // Limpiar formulario
                setFormData({ title: "", content: "", category: "Web", difficulty: 3, status: "draft" });

                // Notificar al dashboard: pasar la idea actualizada para actualizar el estado local inmediatamente
                onSuccess(updatedIdea ?? null);
            } else {
                const data = await res.json().catch(() => ({}));
                console.error('Error en la respuesta del servidor:', data);
            }
        } catch (error) {
            console.error('Error al guardar:', error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <form
            onSubmit={handleSubmit}
            className="bg-white border-2 border-slate-100 p-8 rounded-[2.5rem] shadow-sm flex flex-col gap-6"
        >
            <div className="flex flex-col gap-1">
                <h2 className="text-2xl font-black text-slate-900 tracking-tight flex items-center gap-3">
                    <span>{initialData ? 'Editar Idea' : 'Capturar Idea'}</span>
                    {/* Brain SVG instead of emoji */}
                    <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-slate-900">
                        <path d="M20.24 10.24A6 6 0 0 0 13 4.76V3a1 1 0 0 0-2 0v1.76A6 6 0 0 0 3.76 10.24C2.7 11.3 2 12.83 2 14.5 2 17.54 4.46 20 7.5 20h9a5 5 0 0 0 3.74-8.06z" />
                    </svg>
                </h2>
                <p className="text-slate-400 text-sm">No dejes que el rayo de la creatividad se escape.</p>
            </div>

            <Input
                label="Nombre del Proyecto"
                placeholder="Ej: Quantum Dashboard..."
                value={formData.title}
                onChange={(e) => setFormData({...formData, title: e.target.value})}
                required
            />

            <div className="grid grid-cols-2 gap-4">
                <Input
                    label="Categoría"
                    placeholder="Ej: Mobile, UI, Backend..."
                    value={formData.category}
                    onChange={(e) => setFormData({...formData, category: e.target.value})}
                />

                <div className="flex flex-col gap-2">
                    <label className="text-xs font-black uppercase tracking-widest text-slate-400 ml-2">Dificultad (1-5)</label>
                    <select
                        className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-50 transition-all appearance-none text-slate-700 font-medium"
                        value={formData.difficulty}
                        onChange={(e) => setFormData({...formData, difficulty: Number(e.target.value)})}
                    >
                        {[1, 2, 3, 4, 5].map(num => (
                            <option key={num} value={num}>Nivel {num}</option>
                        ))}
                    </select>
                </div>
            </div>

            <Input
                label="Descripción de la idea"
                placeholder="¿En qué consiste este proyecto?"
                isTextArea
                value={formData.content}
                onChange={(e) => setFormData({...formData, content: e.target.value})}
                required
            />

            <button
                type="submit"
                disabled={loading}
                className="w-full py-5 bg-slate-900 text-white rounded-3xl font-bold text-lg hover:bg-blue-600 transition-all shadow-xl shadow-slate-200 disabled:opacity-50 disabled:cursor-not-allowed active:scale-[0.98]"
            >
                {loading ? "Inyectando en la bóveda..." : initialData ? 'Actualizar en Bóveda' : 'Guardar en Bóveda'}
            </button>
        </form>
    );
};