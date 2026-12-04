export type Role = 'USER' | 'ORGANIZER' | 'ADMIN';

export interface JwtPayload {
  id: number;
  email: string;
  role?: Role;
}

declare global {
  namespace Express {
    interface Request {
      user?: JwtPayload;
    }
  }
}
