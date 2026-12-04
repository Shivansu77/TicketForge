import rateLimit from 'express-rate-limit';
import { Request } from 'express';

// Login: brute force se bachav (IP ke hisaab se)
export const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 min
  max: 10,
  message: { message: 'Too many login attempts, try again later' },
});

// Booking: user ke hisaab se (authMiddleware ke baad lagao)
export const bookingLimiter = rateLimit({
  windowMs: 60 * 1000, // 1 min
  max: 5,
  keyGenerator: (req: Request) => String(req.user?.id ?? req.ip),
  message: { message: 'Too many booking requests, slow down' },
});

// General API limit
export const apiLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 100,
  message: { message: 'Too many requests' },
});
