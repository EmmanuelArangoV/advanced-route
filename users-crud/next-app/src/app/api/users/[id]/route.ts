import { NextResponse } from 'next/server';
import {readDb, writeDb} from "@/src/lib/jsonDb";
import { User } from "@/src/models/types";

interface RouteParams {
    params: Promise<{ id: string }>;
}

export async function PUT(req: Request, { params }: RouteParams) {
    try {
        const { id } = await params;
        const body: Partial<User> = await req.json();
        const db = await readDb();
        const index = db.users.findIndex(u => u.id === id);

        if (index === -1) return NextResponse.json({ error: "Usuario no encontrado" }, { status: 404 });

        // VALIDACIÓN: Email único (excluyendo al usuario actual)
        if (body.email) {
            const emailExists = db.users.some(u => u.email === body.email && u.id !== id);
            if (emailExists) {
                return NextResponse.json({ error: "El correo ya está en uso por otro usuario" }, { status: 400 });
            }
        }

        db.users[index] = { ...db.users[index], ...body };
        await writeDb(db);
        return NextResponse.json(db.users[index]);
    } catch (error) {
        return NextResponse.json({ error: "Error" }, { status: 500 });
    }
}

export async function DELETE(req: Request, { params }: RouteParams) {
    const { id } = await params;
    const db = await readDb();

    if (!db.users.some(u => u.id === id)) {
        return NextResponse.json({ error: "No encontrado" }, { status: 404 });
    }

    db.users = db.users.filter(u => u.id !== id);
    await writeDb(db);
    return NextResponse.json({ message: "Usuario eliminado" });
}