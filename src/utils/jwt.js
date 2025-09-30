import jwt from 'jsonwebtoken';

const secret = process.env.JWT_SECRET;
const expiresIn = process.env.JWT_EXPIRES_IN || '7d';

if (!secret) {
    throw new Error("JWT_SECRET is not defined in environment variables.");
}

export const sign = (payload) => {
    return jwt.sign(payload, secret, { expiresIn });   // JwtPayload = { id: bigint; role: string }
};
export const verify = (token) => {
    return jwt.verify(token, secret);
};
