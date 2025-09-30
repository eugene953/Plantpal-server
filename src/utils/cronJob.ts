import cron from 'node-cron';
import prisma from '../prismaClient';
import { createNotification } from '../service/notificationservice';

// Runs every minutes
cron.schedule('* * * * *', async () => {
  console.log('Checking plants for watering reminders...');

  const now = new Date();

  // Find all plants where nextWatering <= now
  const plantsToWater = await prisma.wateringNeed.findMany({
    where: {
      nextWatering: { lte: now },
    },
    include: { 
        plant: { include: { user: true } }, // include user to get email
    },
  });

  for (const need of plantsToWater) {
    await createNotification(
      need.plant.userId,
      need.plantId,
      'Water your plant',
      `It's time to water your plant: ${need.plant.name}`,
       need.plant.user.email
    );
  }
});
