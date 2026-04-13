import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
    // Check if it's an API route
    if (request.nextUrl.pathname.startsWith('/api/')) {
        const origin = request.headers.get('origin');

        const allowedOrigins = ['http://localhost:63342'];

        const response = request.method === 'OPTIONS'
            ? new NextResponse(null, { status: 204 })
            : NextResponse.next();

        if (origin && allowedOrigins.includes(origin)) {
            response.headers.set('Access-Control-Allow-Origin', origin);
        }

        response.headers.set('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
        response.headers.set('Access-Control-Allow-Headers', 'Content-Type, Authorization');
        response.headers.set('Access-Control-Max-Age', '86400');

        return response;
    }

    return NextResponse.next();
}

export const config = {
    matcher: '/api/:path*',
};