"use client";

import { useState, useEffect } from "react";

export default function Home() {
  const [tab, setTab] = useState<"simulator" | "history">("simulator");
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [history, setHistory] = useState<any[]>([]);

  const fetchHistory = async () => {
    try {
      const res = await fetch("/api/history");
      const data = await res.json();
      if (Array.isArray(data)) {
        // Sort descending by date locally
        data.sort((a: any, b: any) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
        setHistory(data);
      }
    } catch (e) {}
  };

  useEffect(() => {
    if (tab === "history") {
      fetchHistory();
    }
  }, [tab]);

  const handleProcess = async () => {
    if (!text.trim()) return;
    setLoading(true);
    setResult(null);

    try {
      const res = await fetch("/api/vectorize", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Algo salió mal");
      setResult(data);
    } catch (error: any) {
      alert("Error: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans p-6">
      <main className="max-w-4xl mx-auto space-y-8">
        <header className="text-center space-y-4 pt-10">
          <h1 className="text-4xl font-extrabold tracking-tight text-white">Transformers & Embeddings</h1>
          <p className="text-slate-400">
            Ajuste de dimensiones vectoriales (Gratuito) con Xenova Transformers local
          </p>
        </header>

        {/* Tabs */}
        <div className="flex border-b border-slate-800">
          <button
            onClick={() => setTab("simulator")}
            className={`flex-1 py-3 text-sm font-medium transition-colors ${
              tab === "simulator" ? "text-indigo-400 border-b-2 border-indigo-500" : "text-slate-400 hover:text-slate-200"
            }`}
          >
            Simulador
          </button>
          <button
            onClick={() => setTab("history")}
            className={`flex-1 py-3 text-sm font-medium transition-colors ${
              tab === "history" ? "text-indigo-400 border-b-2 border-indigo-500" : "text-slate-400 hover:text-slate-200"
            }`}
          >
            Historial de Vectores
          </button>
        </div>

        {/* Tab Content: Simulator */}
        {tab === "simulator" && (
          <div className="space-y-6 animate-in fade-in zoom-in-95 duration-200">
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 space-y-4 shadow-lg shadow-black/50">
              <label htmlFor="text-input" className="block text-sm font-medium text-slate-300">
                Texto para Vectorizar
              </label>
              <textarea
                id="text-input"
                className="w-full h-32 bg-slate-950 border border-slate-800 rounded-lg p-4 text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
                placeholder="Escribe aquí el texto para convertir..."
                value={text}
                onChange={(e) => setText(e.target.value)}
              />
              <button
                onClick={handleProcess}
                disabled={loading || !text.trim()}
                className="w-full py-3 px-4 bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-800 disabled:text-slate-500 text-white font-semibold rounded-lg transition-colors"
              >
                {loading ? "Procesando de fondo..." : "Procesar y Guardar Vector Optimizado"}
              </button>
            </div>

            {result && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 space-y-4">
                  <h3 className="text-lg font-semibold text-slate-200 border-b border-slate-800 pb-2">
                    Modo Full (Estándar)
                  </h3>
                  <div className="space-y-2 text-sm">
                    <p className="flex justify-between"><span className="text-slate-500">Dimensiones</span> <span className="font-mono text-indigo-300">{result.dimensions.full}</span></p>
                    <p className="flex justify-between"><span className="text-slate-500">Bytes en memoria</span> <span className="font-mono">{result.bytes.full} B</span></p>
                    <p className="flex justify-between"><span className="text-slate-500">Costo almac.</span> <span className="font-mono text-red-400">Alto</span></p>
                  </div>
                </div>

                <div className="bg-slate-900 border border-indigo-900/50 rounded-xl p-6 space-y-4 relative overflow-hidden">
                  <div className="absolute top-0 right-0 bg-indigo-600 text-xs px-2 py-1 rounded-bl-lg font-bold">
                    Guardado en Pinecone
                  </div>
                  <h3 className="text-lg font-semibold text-indigo-300 border-b border-slate-800 pb-2">
                    Modo Optimizado
                  </h3>
                  <div className="space-y-2 text-sm">
                    <p className="flex justify-between"><span className="text-slate-500">Dimensiones</span> <span className="font-mono text-emerald-300">{result.dimensions.optimized}</span></p>
                    <p className="flex justify-between"><span className="text-slate-500">Bytes en memoria</span> <span className="font-mono">{result.bytes.optimized} B</span></p>
                    <p className="flex justify-between"><span className="text-slate-500">Costo almac.</span> <span className="font-mono text-emerald-400">Bajo</span></p>
                  </div>
                  <div className="pt-4 mt-4 border-t border-slate-800 text-center">
                    <p className="text-emerald-400 font-medium">
                      Ahorro de espacio: {result.savings.toFixed(2)}%
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Tab Content: History */}
        {tab === "history" && (
          <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden shadow-lg shadow-black/50 animate-in fade-in zoom-in-95 duration-200">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-950 text-slate-400">
                  <tr>
                    <th className="px-6 py-4 font-medium">Texto Original</th>
                    <th className="px-6 py-4 font-medium text-right">Bytes (Full)</th>
                    <th className="px-6 py-4 font-medium text-right">Bytes (Opt)</th>
                    <th className="px-6 py-4 font-medium text-right">Ahorro</th>
                    <th className="px-6 py-4 font-medium text-right">Fecha</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/50">
                  {history.length > 0 ? (
                    history.map((item) => (
                      <tr key={item.id} className="hover:bg-slate-800/50 transition-colors">
                        <td className="px-6 py-4 max-w-xs truncate text-slate-300" title={item.text}>
                          {item.text || "Sin texto"}
                        </td>
                        <td className="px-6 py-4 text-right font-mono text-slate-400">
                          {item.fullBytes} B
                        </td>
                        <td className="px-6 py-4 text-right font-mono text-emerald-400">
                          {item.optBytes} B
                        </td>
                        <td className="px-6 py-4 text-right font-medium text-indigo-400">
                          {item.savings ? item.savings.toFixed(2) : 0}%
                        </td>
                        <td className="px-6 py-4 text-right text-slate-500 text-xs">
                          {new Date(item.createdAt).toLocaleString()}
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={5} className="px-6 py-8 text-center text-slate-500">
                        No hay datos en Pinecone o cargando...
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
