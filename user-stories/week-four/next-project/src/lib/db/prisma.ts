import { PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
    throw new Error(
        'ERROR: DATABASE_URL no está definida en .env.local'
    );
}

const adapter = new PrismaPg({ connectionString });

declare global {
    var __prisma__: PrismaClient | undefined;
}

export const prisma =
    global.__prisma__ ?? new PrismaClient({ adapter });

if (process.env.NODE_ENV !== 'production') {
    global.__prisma__ = prisma;
}

export default prisma;