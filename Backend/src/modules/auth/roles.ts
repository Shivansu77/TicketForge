import { requireRole } from './requireRole';

export const isUser = requireRole('USER', 'ORGANIZER', 'ADMIN'); // koi bhi logged-in
export const isOrganizer = requireRole('ORGANIZER', 'ADMIN');
export const isAdmin = requireRole('ADMIN');