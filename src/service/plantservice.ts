import prisma from '../prismaClient';

// Create a new plant
export const createPlantService = async (data: {
  userId: number;
  name: string;
  species?: string;
  purchaseDate?: Date;
  imageUrl?: string;
  wateringNeed?: {
    amountLiters: number;
    frequencyDays: number;
    lastWatered?: Date;
    nextWatering?: Date;
  };
}) => {
  return prisma.plant.create({
   data: {
      userId: data.userId,
      name: data.name,
      species: data.species,
      purchaseDate: data.purchaseDate,
      imageUrl: data.imageUrl,
      ...(data.wateringNeed && {
        wateringNeed: {
          create: data.wateringNeed, 
        },
      }),
    },
    include: {
      wateringNeed: true, 
    },
  });
};


// Get all plants for a user
export const getAllPlantsService = async (userId: number) => {
  return prisma.plant.findMany({
    where: { userId },
    include: {
      wateringNeed: true,
      wateringHistory: true,
      notifications: true,
    },
    orderBy: {
      id: 'desc', // latest plants first
    },
  });
};



// Get a plant by ID
export const getPlantByIdService = async (id: number) => {
  return prisma.plant.findUnique({
    where: { id },
    include: {
      wateringNeed: true,
      wateringHistory: true,
      notifications: true,
    },
  });
};

// Update a plant by ID
export const updatePlantService = async (
  id: number,
  data: {
    name?: string;
    species?: string;
    purchaseDate?: Date;
    imageUrl?: string;
  }
) => {
  return prisma.plant.update({
    where: { id },
    data,
  });
};

// Delete a plant by ID
export const deletePlantService = async (id: number) => {
  return prisma.plant.delete({
    where: { id },
  });
};