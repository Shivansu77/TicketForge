import { Request, Response } from "express";
import { z } from "zod";
import { prisma } from "../../lib/prisma";

const createEventSchema = z.object({
  title: z.string().min(3).max(150),
  description: z.string().max(2000).optional(),
  date: z.coerce.date().refine((d) => d > new Date(), {
    message: "Date must be in the future",
  }),
  location: z.string().min(2).max(200),
  priceCents: z.number().int().min(0),
  status: z.enum(["DRAFT", "PUBLISHED"]).optional(),
});

export const createEvent = async (req: Request, res: Response) => {
  const parsed = createEventSchema.safeParse(req.body);

  if (!parsed.success) {
    return res.status(400).json({
      message: "Invalid input",
      errors: parsed.error.flatten().fieldErrors,
    });
  }

  const organizerId = req.user?.id;
  if (!organizerId) {
    return res.status(401).json({ message: "Authentication required" });
  }

  try {
    const event = await prisma.event.create({
      data: {
        ...parsed.data,
        organizerId,
      },
    });

    return res.status(201).json({
      message: "Event created successfully",
      event,
    });
  } catch (err) {
    console.error("Failed to create event:", err);
    return res.status(500).json({ message: "Internal server error" });
  }
};

const getAllEventsSchema = z.object({
  status: z.enum(["DRAFT", "PUBLISHED"]).optional(),
  dateFrom: z.coerce.date().optional(),
  dateTo: z.coerce.date().optional(),
});

export const getAllEvents = async (req: Request, res: Response) => {
  const parsed = getAllEventsSchema.safeParse(req.query);

  if (!parsed.success) {
    return res.status(400).json({
      message: "Invalid query parameters",
      errors: parsed.error.flatten().fieldErrors,
    });
  }

  try {
    const events = await prisma.event.findMany({
      where: {
        status: parsed.data.status,
        date: {
          gte: parsed.data.dateFrom,
          lte: parsed.data.dateTo,
        },
      },
    });

    return res.status(200).json({
      message: "Events fetched successfully",
      events,
    });
  } catch (err) {
    console.error("Failed to fetch events:", err);
    return res.status(500).json({ message: "Internal server error" });
  }
};
