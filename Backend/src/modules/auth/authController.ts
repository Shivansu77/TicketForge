import express, { Request, Response } from 'express';
import { prisma } from '../../lib/prisma';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { jwtSecret } from '../../config/env';

export const register = async (req: Request, res: Response) => {
  const { email, name , password , role } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: 'Email and password are required' });
  }

  const existingUser = await prisma.user.findUnique({
    where: { email },
  });
  if (!role) {
    return res.status(400).json({ message: 'Role is required' });
  }

  if (existingUser) {
    return res.status(400).json({ message: 'User already exists' });
  }
  try {
    const hashedPassword = await bcrypt.hash(password, 10);
    
    await prisma.user.create({
      data: { email, name, password: hashedPassword, role },
    });

    res.send(`user created successfully ${name} ${email}`);
    
  } catch (error) {
    console.error('Unable to create user:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};


export const loginUser = async (req: Request, res: Response) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: 'Email and password are required' });
  }

  try {
    // 1. Use `await` and `findUnique` with `where`
    const person = await prisma.user.findUnique({
      where: { email },
    });

    // 2. Handle user not found
    if (!person) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    // 3. Compare hashed password securely (never plain-text ===)
    const isPasswordValid = await bcrypt.compare(password, person.password);
    if (!isPasswordValid) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    // 4. Generate a JWT token so the user stays authenticated
    const token = jwt.sign(
      { id: person.id, email: person.email, role: person.role },
      jwtSecret,
      { expiresIn: '1h' }
    );

    return res.status(200).json({
      message: 'User logged in successfully',
      token,
      user: {
        id: person.id,
        email: person.email,
      },
    });
  } catch (err) {
    console.error('Unable to login:', err);
    return res.status(500).json({ message: 'Internal server error' });
  }
};



export const getAllUsers = async (req: Request, res: Response) => {
    const users = await prisma.user.findMany();
    const html = users.map((e) => `<h1>${e.name} (${e.email})</h1>`).join(' ');
    res.send(html);
};

export const logoutUser = async (req: Request, res: Response) => {
     return res.status(200).json({ message: 'Logged out successfully' });
}

export const getMe = async (req: Request, res: Response) => {
  const userId = req.user?.id; // Assuming you have a middleware that sets req.user

  if (!userId) {
    return res.status(401).json({ message: 'Unauthorized' });
  }

  try {
    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: { id: true, email: true, name: true }, // Select only necessary fields
    });

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    return res.status(200).json({ user });
  } catch (err) {
    console.error('Unable to fetch user:', err);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

