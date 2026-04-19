import {NextResponse} from "next/server";
import {AuthService} from "@/server/services/authService";

export async function POST(request: Request) {
    try {
        const {email, password} = await request.json();

        const {user, token} = await AuthService.login(email, password);

        const response = NextResponse.json(
            { message: 'Login exitoso', user: { id: user.id, email: user.email, name: user.name } },
            { status: 200 }
        );

        response.cookies.set('auth_token', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'strict',
            maxAge: 8 * 60 * 60, // 8 horas
            path: '/',
        });

        return response;
    } catch (error: any) {
        return NextResponse.json(
            { error: 'Error al iniciar sesión', details: error.message },
            { status: 401 }
        );
    }
}