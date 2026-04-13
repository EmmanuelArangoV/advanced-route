import { NextResponse } from 'next/server';
import { readDb, writeDb } from "@/src/lib/jsonDb";
import { Client } from "@/src/models/types";

export async function GET() {
    try {
        const db = await readDb();
        return NextResponse.json(db.clients);
    } catch (error) {
        return NextResponse.json({ error: "Error al leer la base de datos" }, { status: 500 });
    }
}

export async function POST(req: Request) {
    try {
        const body: Omit<Client, 'id'> = await req.json();
        const db = await readDb();

        // VALIDACIÓN: Evitar duplicados
        if (db.clients.some(c => c.email === body.email)) {
            return NextResponse.json({ error: "El correo ya existe" }, { status: 400 });
        }

        const newClient: Client = { id: Date.now().toString(), ...body };
        db.clients.push(newClient);
        await writeDb(db);

        return NextResponse.json(newClient, { status: 201 });
    } catch (error) {
        return NextResponse.json({ error: "Error" }, { status: 400 });
    }
}