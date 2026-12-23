import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { jwtSecret } from '../config/env';
import type { Role } from '../types/express';

type TokenClaims = jwt.JwtPayload & {
    id?: unknown;
    userId?: unknown;
    email?: unknown;
    role?: Role;
};

export const authMiddleware = (req: Request, res: Response, next: NextFunction) => {
    const token = req.headers.authorization?.split(' ')[1]; // Assuming the token is sent in the Authorization header as "Bearer <token>"

    if (!token) {
        return res.status(401).json({ message: 'No token provided' });
    }

    try {
        const decoded = jwt.verify(token, jwtSecret) as TokenClaims;
        // Support tokens issued before the payload field was renamed from userId to id.
        const userId = typeof decoded.id === 'number' ? decoded.id : decoded.userId;
        const email = typeof decoded.email === 'string' ? decoded.email : undefined;

        if (typeof userId !== 'number' || !Number.isInteger(userId) || !email) {
            return res.status(401).json({ message: 'Invalid token' });
        }

        req.user = { id: userId, email, role: decoded.role }; // Attach normalized user information
        next(); // Proceed to the next middleware or route handler
    } catch (error) {
        return res.status(401).json({ message: 'Invalid token' });
    }

};
