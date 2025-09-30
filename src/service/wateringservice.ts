import prisma from '../prismaClient';


// Mark a plant as watered a
export const markPlantWateredService = async (
  plantId: number,
  userId: number,
  amountLiters: number,
  note?: string
) => {
  // Fetch plant
  const plant = await prisma.plant.findUnique({
    where: { id: plantId },
    select: { id: true, name: true },
  });

  if (!plant) {
    throw new Error('Plant not found');
  }

  // Create a watering history record
  const wateringHistory = await prisma.wateringHistory.create({
    data: {
      plantId,
      userId,
      amountLiters,
      note,
    },
  });

  // Update lastWatered and nextWatering in WateringNeed if exists
  const wateringNeed = await prisma.wateringNeed.findUnique({
    where: { plantId },
  });

  if (wateringNeed) {
    const now = new Date();
    const nextWatering = new Date(
      now.getTime() + wateringNeed.frequencyDays * 24 * 60 * 60 * 1000
    );

    await prisma.wateringNeed.update({
      where: { plantId },
      data: {
        lastWatered: now,
        nextWatering,
      },
    });
  }

  return { ...wateringHistory, plantName: plant.name };
};


// Get watering history for a plant
export const getWateringHistoryService = async (plantId: number) => {
  return prisma.wateringHistory.findMany({
    where: { plantId },
    orderBy: { date: 'desc' },
    include: {
      plant: {
        select: { name: true },
      },
    },
  });
};

// Get watering history for a specific user
export const getUserWateringHistoryService = async (userId: number) => {
  return prisma.wateringHistory.findMany({
    where: { userId },
    orderBy: { date: 'desc' },
    include: {
      plant: {
        select: { name: true }, // Include plant name
      },
    },
  });
};
