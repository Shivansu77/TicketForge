import 'dotenv/config';

const jwtSecret: string = process.env.JWT_SECRET?.trim() ?? '';

if (!jwtSecret) {
  throw new Error(
    'JWT_SECRET is missing. Add it to Backend/.env before starting the server.',
  );
}

export { jwtSecret };
