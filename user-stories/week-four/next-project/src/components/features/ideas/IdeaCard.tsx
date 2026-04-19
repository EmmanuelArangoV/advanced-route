"use client";
import { Idea } from "@/types/idea";

interface IdeaCardProps {
    idea: Idea;
    onDelete: (id: string) => void;
    onEdit: (idea: Idea) => void;
}

export const IdeaCard = ({ idea, onDelete, onEdit }: IdeaCardProps) => {

    const difficultyStyles: Record<number, string> = {
        1: "bg-emerald-100 text-emerald-700",
        2: "bg-sky-100 text-sky-700",
        3: "bg-amber-100 text-amber-700",
        4: "bg-orange-100 text-orange-700",
        5: "bg-rose-100 text-rose-700",
    };

    return (
        <div className="group bg-white border border-slate-200 rounded-4xl p-7 transition-all duration-300 hover:shadow-2xl hover:border-transparent flex flex-col h-full relative overflow-hidden">

            {/* Decoración de fondo para que se vea Pro */}
            <div className="absolute -right-4 -top-4 w-24 h-24 bg-slate-50 rounded-full group-hover:scale-150 transition-transform duration-500 opacity-50" />

            <div className="relative">
                {/* Header */}
                <div className="flex justify-between items-start mb-6">
          <span className={`px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${difficultyStyles[idea.difficulty] || "bg-slate-100 text-slate-500"}`}>
            {idea.category}
          </span>
                    <span className="text-xl text-amber-500">
                        {/* Lightbulb SVG */}
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="inline-block">
                            <path d="M9 18h6" />
                            <path d="M10 22h4" />
                            <path d="M12 2a6 6 0 0 0-4 10c0 2.5 1 3 2 5h4c1-2 2-2.5 2-5a6 6 0 0 0-4-10z" />
                        </svg>
                    </span>
                </div>

                {/* Cuerpo */}
                <div className="flex-1 mb-8">
                    <h3 className="text-xl font-bold text-slate-900 mb-3">
                        {idea.title}
                    </h3>
                    <p className="text-slate-500 text-sm leading-relaxed line-clamp-4">
                        {idea.content}
                    </p>
                </div>

                {/* Footer */}
                <div className="pt-6 border-t border-slate-100 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-slate-400">NIVEL {idea.difficulty}</span>
                    </div>

                    <div className="flex gap-2">
                        <button
                            onClick={() => onEdit(idea)}
                            aria-label="Editar idea"
                            className="w-10 h-10 flex items-center justify-center bg-slate-50 hover:bg-blue-50 text-slate-400 hover:text-blue-600 rounded-xl transition-colors"
                        >
                            {/* Edit (pencil) SVG */}
                            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M12 20h9" />
                                <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4 12.5-12.5z" />
                            </svg>
                        </button>
                        <button
                            onClick={() => onDelete(idea.id)}
                            aria-label="Eliminar idea"
                            className="w-10 h-10 flex items-center justify-center bg-slate-50 hover:bg-rose-50 text-slate-400 hover:text-rose-600 rounded-xl transition-colors"
                        >
                            {/* Trash SVG */}
                            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                                <polyline points="3 6 5 6 21 6" />
                                <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
                                <path d="M10 11v6" />
                                <path d="M14 11v6" />
                            </svg>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};