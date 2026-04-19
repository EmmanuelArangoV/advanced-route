"use client";

import { useEffect, useState } from "react";
import { useRouter } from 'next/navigation';
import { Idea } from "@/types/idea";
import { IdeaCard } from "@/components/features/ideas/IdeaCard";
import { IdeaForm } from "@/components/features/ideas/IdeaForm";

export default function DashboardPage() {
    const router = useRouter();
    const [ideas, setIdeas] = useState<Idea[]>([]);
    const [loading, setLoading] = useState(true);
    const [editingIdea, setEditingIdea] = useState<Idea | null>(null);

    // 1. Cargar la Bóveda desde MongoDB
    const fetchIdeas = async () => {
        try {
            const res = await fetch("/api/dashboard");
            if (!res.ok) {
                console.error("Error al obtener datos: response not OK", res.status);
                setIdeas([]);
                return;
            }
            const data = await res.json();
            setIdeas(data);
        } catch (error) {
            console.error("Error en la conexión:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchIdeas();
    }, []);

    // 2. Eliminar Idea
    const handleDelete = async (id: string) => {
        if (!confirm("¿Deseas eliminar permanentemente esta idea de la bóveda?")) return;

        try {
            const res = await fetch(`/api/dashboard/${id}`, { method: "DELETE" });
            if (res.ok) {
                setIdeas(prev => prev.filter(idea => idea.id !== id));
            }
        } catch (error) {
            alert("No se pudo eliminar la idea.");
        }
    };

    // 3. Preparar Edición
    const handleEdit = (idea: Idea) => {
        console.debug('[Dashboard] editar idea', idea.id);
        setEditingIdea(idea);
        // Hacemos scroll suave hacia el formulario para que el usuario sepa qué pasó
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <div className="min-h-screen bg-[#F8FAFC] text-slate-900 font-sans selection:bg-blue-100 selection:text-blue-700">

            {/* HEADER ESTILIZADO */}
            <header className="w-full bg-white border-b border-slate-200 sticky top-0 z-10">
                <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-slate-900 rounded-xl flex items-center justify-center text-xl shadow-lg shadow-slate-200">
                            {/* Gem / logo SVG */}
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M12 2l3 6 6 1-4 4 1 6-6-3-6 3 1-6-4-4 6-1 3-6z" />
                            </svg>
                        </div>
                        <div>
                            <h1 className="text-xl font-black tracking-tight leading-none">IDEA VAULT</h1>
                            <span className="text-[10px] font-bold text-blue-600 uppercase tracking-[0.2em]">Dashboard de Control</span>
                        </div>
                    </div>

                    <div className="flex items-center gap-4">
                        <div className="hidden md:block text-right">
                            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Total Ideas</p>
                            <p className="text-lg font-black text-slate-800 leading-none">{ideas.length}</p>
                        </div>
                        {/* Logout button */}
                        <div>
                            <button
                                onClick={async () => {
                                    try {
                                        await fetch('/api/auth/logout', { method: 'POST', credentials: 'include' });
                                    } catch (err) {
                                        console.error('[logout] error', err);
                                    }
                                    router.push('/login');
                                }}
                                aria-label="Cerrar sesión"
                                title="Cerrar sesión"
                                className="w-10 h-10 flex items-center justify-center bg-slate-50 hover:bg-slate-100 text-slate-500 rounded-xl transition-colors"
                            >
                                {/* Logout SVG */}
                                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                                    <polyline points="16 17 21 12 16 7" />
                                    <line x1="21" y1="12" x2="9" y2="12" />
                                </svg>
                            </button>
                        </div>
                    </div>
                </div>
            </header>

            <main className="max-w-7xl mx-auto px-6 py-12">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
                    
                    <section className="lg:col-span-4 sticky top-28">
                        {/* Usar objeto any para evitar comprobación JSX estricta en tiempo de compilación */}
                        {(() => {
                            const formProps: any = {
                                onSuccess: (updated?: any) => {
                                    // Si el backend devolvió la idea actualizada, actualizarla localmente
                                    if (updated && updated.id) {
                                        setIdeas(prev => prev.map(i => i.id === updated.id ? updated : i));
                                    } else {
                                        // Si no hay idea actualizada (creación), refrescar lista
                                        fetchIdeas();
                                    }
                                    setEditingIdea(null);
                                },
                                initialData: editingIdea ?? undefined,
                            };
                            return <IdeaForm {...formProps} />;
                        })()}

                        {editingIdea && (
                            <button
                                onClick={() => setEditingIdea(null)}
                                className="mt-4 w-full py-2 text-xs font-bold text-slate-400 hover:text-slate-600 transition-colors uppercase tracking-widest flex items-center justify-center gap-2"
                            >
                                {/* X icon SVG */}
                                <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <line x1="18" y1="6" x2="6" y2="18" />
                                    <line x1="6" y1="6" x2="18" y2="18" />
                                </svg>
                                Cancelar edición y crear nueva
                            </button>
                        )}
                    </section>
                    
                    <section className="lg:col-span-8">
                        <div className="flex flex-col gap-6">
                            <div className="flex items-center justify-between">
                                <h2 className="text-sm font-black text-slate-400 uppercase tracking-[0.3em]">Bóveda Reciente</h2>
                                <div className="h-px flex-1 bg-slate-200 mx-6 opacity-50" />
                            </div>

                            {loading ? (
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    {[1, 2, 3, 4].map(i => (
                                        <div key={i} className="h-64 bg-slate-100 rounded-4xl animate-pulse" />
                                    ))}
                                </div>
                            ) : (
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    {ideas.map((idea) => (
                                        <IdeaCard
                                            key={idea.id}
                                            idea={idea}
                                            onDelete={handleDelete}
                                            onEdit={handleEdit}
                                        />
                                    ))}

                                    {ideas.length === 0 && (
                                        <div className="col-span-full py-20 border-2 border-dashed border-slate-200 rounded-3xl flex flex-col items-center justify-center text-slate-400 italic">
                                            <span className="text-4xl mb-4 opacity-30 text-slate-300">
                                                {/* Empty state moon SVG */}
                                                <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                                                    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                                                </svg>
                                            </span>
                                            No hay ideas registradas todavía.
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>
                    </section>

                </div>
            </main>
        </div>
    );
}