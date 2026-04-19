import { NextResponse } from 'next/server';
import { IdeaService } from '@/server/services/ideaService';

export async function GET() {
    try {
        const ideas = await IdeaService.getAll();
        return NextResponse.json(ideas);
    } catch (error) {
        console.error("Error en GET /api/dashboard:", error);
        return NextResponse.json({ error: "No se pudieron cargar las ideas" }, { status: 500 });
    }
}

export async function POST(request: Request) {
    try {
        const body = await request.json();
        if (!body.title || !body.content) {
            return NextResponse.json({ error: "Título y contenido son obligatorios" }, { status: 400 });
        }

        const result = await IdeaService.create(body);
        return NextResponse.json(result, { status: 201 });
    } catch (error) {
        console.error("Error en POST /api/dashboard:", error);
        return NextResponse.json({ error: "Error al guardar la idea" }, { status: 500 });
    }
}