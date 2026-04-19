import { NextResponse } from 'next/server';
import { IdeaService } from '@/server/services/ideaService';

export async function DELETE(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;
        await IdeaService.delete(id);
        return NextResponse.json({ message: "Idea eliminada correctamente" });
    } catch (error) {
        return NextResponse.json({ error: "Error al eliminar" }, { status: 500 });
    }
}

export async function PUT(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;
        const body = await request.json();
        console.debug('[API] PUT /api/dashboard/:id', id, 'body', body);
        const updated = await IdeaService.update(id, body);
        if (!updated) {
            console.error('[API] PUT did not find doc after update for id', id);
            return NextResponse.json({ error: 'No se encontró la idea' }, { status: 404 });
        }
        console.debug('[API] PUT updated idea', updated.id);
        return NextResponse.json({ message: "Idea actualizada con éxito", idea: updated }, { status: 200 });
    } catch (error) {
        return NextResponse.json({ error: "Error al actualizar" }, { status: 500 });
    }
}