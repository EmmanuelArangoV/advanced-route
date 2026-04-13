import { NextResponse } from 'next/server';
import { readDb, writeDb } from "@/src/lib/jsonDb";
import { User } from "@/src/models/types";

export async function GET() {
    try {
        const db = await readDb();
        return NextResponse.json(db.users);
    } catch (error) {
        return NextResponse.json({ error: "Error al leer la base de datos" }, { status: 500 });
    }
}

export async function POST(req: Request) {
    try {
        const body: Omit<User, 'id'> = await req.json();
        const db = await readDb();

        // VALIDACIÓN: No permitir correos repetidos
        if (db.users.some(u => u.email === body.email)) {
            return NextResponse.json({ error: "Este correo electrónico ya está registrado" }, { status: 400 });
        }

        const newUser: User = { id: Date.now().toString(), ...body };
        db.users.push(newUser);
        await writeDb(db);

        return NextResponse.json(newUser, { status: 201 });
    } catch (error) {
        return NextResponse.json({ error: "Error al crear" }, { status: 400 });
    }
}