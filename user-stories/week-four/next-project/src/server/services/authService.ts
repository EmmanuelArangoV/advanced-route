import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { prisma } from '@/lib/db/prisma';

const JWT_SECRET = process.env.JWT_SECRET || 'secret_por_defecto_123';

export const AuthService = {
    async register(email: string, pass: string, name?: string) {
        // 1. Encriptar la contraseña (10 rondas de sal)
        const hashedPassword = await bcrypt.hash(pass, 10);

        return await prisma.user.create({
            data: {
                email: email,
                password: hashedPassword,
                name: name
            }
        });
    },


    async login(email: string, pass: string) {
        const user = await prisma.user.findUnique({
            where: { email }
        });

        if (!user) {
            throw new Error('Credenciales inválidas');
        }

        const isMatch = await bcrypt.compare(pass, user.password);
        if (!isMatch) {
            throw new Error('Credenciales inválidas');
        }

        const token = jwt.sign(
            { userId: user.id, email: user.email },
            JWT_SECRET,
            { expiresIn: '8h' }
        );
        return {
            token,
            user: { id: user.id, email: user.email, name: user.name }
        };
    }
};