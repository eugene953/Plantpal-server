import prisma from '../prismaClient';
import { sendNotificationEmail } from '../utils/emailService';
import { sendNotification } from '../utils/websocket';


// Create a notification record and send via WebSocket
export const createNotification = async (userId: number, plantId: number | null, title: string, message: string, userEmail?: string) => {
  const notification = await prisma.notification.create({
    data: {
      userId,
      plantId,
      title,
      message,
    },
  });

  // Send real-time notification via WebSocket
  sendNotification(userId, { title, message });

   // Send email if userEmail is provided
  if (userEmail) {
    const html = `<h3>${title}</h3><p>${message}</p>`;
    await sendNotificationEmail(userEmail, title, message, html);
  }


  return notification;
};
