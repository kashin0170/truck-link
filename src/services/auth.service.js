import { prisma } from '../db/client.js';
import { hash, compare } from '../utils/crypto.js';
import { sign } from '../utils/jwt.js';

export async function register(name, phone, email, password, role) {
    const passwordHash = await hash(password);

    // Check if phone number already exists
    const existingUser = await prisma.user.findUnique({
        where: {
            phone: phone, // Check for phone number uniqueness
        },
    });

    if (existingUser) {
        throw new Error('Phone number is already in use');
    }

    const user = await prisma.user.create({
        data: { name, phone, email, passwordHash, role },
    });
    user.id = user.id.toString(); 
    const token = sign({ id: user.id, role: user.role });

    return { user, token };
}

export async function login(phone, password) {
    const user = await prisma.user.findUnique({ where: { phone } });

    if (!user) {
        const error = new Error('Invalid credentials');
        error.status = 401;
        throw error;
    }

    const ok = await compare(password, user.passwordHash);

    if (!ok) {
        const error = new Error('Invalid credentials');
        error.status = 401;
        throw error;
    }
    user.id = user.id.toString(); 
    const token = sign({ id: user.id.toString(), role: user.role });

    return { user, token };
}
