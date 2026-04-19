import {NextResponse} from "next/server";
import {AuthService} from "@/server/services/authService";

export async function POST(request: Request) {
    try {
        const {email, password, name} = await request.json();

        if (!email || !password) {
            return NextResponse.json(
                { error: 'Email y contraseña son requeridos' },
                { status: 400 }
            );
        }

        const user = await AuthService.register(email, password, name);

        return NextResponse.json(
            { message: 'Usuario registrado exitosamente', user: { id: user.id, email: user.email, name: user.name } },
            { status: 201 }
        );
    } catch (error: any) {
        if (error.code === 'P2002') {
            return NextResponse.json(
                { error: 'El email ya está registrado' },
                { status: 409 }
            );
        }

        return NextResponse.json(
            { error: 'Error al registrar el usuario', details: error.message },
            { status: 500 }
        );
    }
}