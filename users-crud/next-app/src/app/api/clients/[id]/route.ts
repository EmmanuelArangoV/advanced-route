import { NextResponse } from 'next/server';
import { readDb, writeDb } from '@/src/lib/jsonDb';
import { Client } from '@/src/models/types';

interface RouteParams {
    params: Promise<{ id: string }>;
}

export async function PUT(req: Request, { params }: RouteParams) {
    try {
        const { id } = await params;
        const body: Partial<Client> = await req.json();
        const db = await readDb();
        const index = db.clients.findIndex(c => c.id === id);

        if (index === -1) return NextResponse.json({ error: "No encontrado" }, { status: 404 });

        // Validación: Si intenta cambiar el email, verificar que no exista ya en OTRO cliente
        if (body.email) {
            const emailExists = db.clients.some(c => c.email === body.email && c.id !== id);
            if (emailExists) {
                return NextResponse.json({ error: "Este correo ya está registrado por otro cliente" }, { status: 400 });
            }
        }

        db.clients[index] = { ...db.clients[index], ...body };
        await writeDb(db);

        return NextResponse.json(db.clients[index]);
    } catch (error) {
        return NextResponse.json({ error: "Error al actualizar" }, { status: 500 });
    }
}

export async function DELETE(req: Request, { params }: RouteParams) {
    const { id } = await params;
    const db = await readDb();

    if (!db.clients.some(c => c.id === id)) {
        return NextResponse.json({ error: "No encontrado" }, { status: 404 });
    }

    db.clients = db.clients.filter(c => c.id !== id);
    await writeDb(db);
    return NextResponse.json({ message: "Cliente eliminado" });
}