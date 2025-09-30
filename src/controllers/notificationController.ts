
import { Request, Response } from 'express';
import prisma from '../prismaClient';

// Get notifications for a user for yest purpose
export const getNotifications = async (req: Request, res: Response) => {
  const userId = Number(req.params.userId);
  const notifications = await prisma.notification.findMany({
    where: { userId },
    orderBy: { createdAt: 'desc' },
  });
  res.json(notifications);
};
