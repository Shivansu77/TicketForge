import express, { Request, Response } from 'express';
import { prisma } from '../../lib/prisma';

export const createUser = async (req: Request, res: Response) => {
  const { email, name } = req.body;

  await prisma.user.create({
    data: { email, name },
  });

  res.send(`user created successfully ${name} ${email}`);
};


export const getAllUsers = async (req: Request, res: Response) => {
    const users = await prisma.user.findMany();
    const html = users.map((e) => `<h1>${e.name} (${e.email})</h1>`).join(' ');
    res.send(html);
};

export const updateUser = async (req: Request, res: Response) => {
    const email = decodeURIComponent(req.params.email as string);
    const name = req.body?.name;

    if (!name || typeof name !== 'string') {
        return res.status(400).send('name is required in JSON body');
    }

    try {
        const user = await prisma.user.update({
            where: { email },
            data: { name },
        });
        res.json(user);
    } catch (error: any) {
        if (error.code === 'P2025') {
            return res.status(404).send('User not found');
        }
        console.error(error);
        res.status(500).send('Something went wrong');
    }
};