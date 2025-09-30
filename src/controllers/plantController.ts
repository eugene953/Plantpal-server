import { Request, Response } from 'express';
import { createPlantService, deletePlantService, getAllPlantsService, getPlantByIdService, updatePlantService } from '../service/plantservice';


// POST /api/plants
export const createPlant = async (req: Request, res: Response) => {
  try {
    const { userId, name, species, purchaseDate, imageUrl, wateringNeed } = req.body;
    if (!userId || !name) {
      return res.status(400).json({ message: 'userId and name are required' });
    }

    const userIdNum = Number(userId);
if (!userIdNum || isNaN(userIdNum)) {
  return res.status(400).json({ message: 'Invalid userId' });
}

 // Parse wateringNeed if provided
    let wateringNeedObj;
    if (wateringNeed) {
      try {
        wateringNeedObj = JSON.parse(wateringNeed);
      } catch (err) {
        return res.status(400).json({ message: 'Invalid wateringNeed format' });
      }
    }

    const plant = await createPlantService({
      userId: Number(userId),
      name,
      species,
      purchaseDate: purchaseDate ? new Date(purchaseDate) : undefined,
      imageUrl, // comes from uploadToCloudinary
      wateringNeed: wateringNeedObj,
    });

    res.status(201).json(plant);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

// GET /api/plants - fetch all plants for the logged-in user
export const getAllPlants = async (req: Request, res: Response) => {
  try {
    if (!req.user) {
      return res.status(401).json({ message: 'Unauthorized' });
    }

    const userId = Number(req.user.id);
    if (isNaN(userId)) {
      return res.status(400).json({ message: 'Invalid user ID' });
    }

    const plants = await getAllPlantsService(userId);
    res.json(plants);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Internal server error' });
  }
};




// GET /api/plants/:id
export const getPlantById = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    if (isNaN(id)) {
      return res.status(400).json({ message: 'Invalid plant ID' });
    }

    const plant = await getPlantByIdService(id);
    if (!plant) {
      return res.status(404).json({ message: 'Plant not found' });
    }

    res.json(plant);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Internal server error' });
  }
};


// UPDATE /api/plants/:id
export const updatePlant = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    if (isNaN(id)) {
      return res.status(400).json({ message: 'Invalid plant ID' });
    }

    const { name, species, purchaseDate, imageUrl } = req.body;

    const updatedPlant = await updatePlantService(id, {
      name,
      species,
      purchaseDate: purchaseDate ? new Date(purchaseDate) : undefined,
      imageUrl,
    });

    res.json(updatedPlant);
  } catch (error: any) {
    if (error.code === 'P2025') {
      // Prisma error: record not found
      return res.status(404).json({ message: 'Plant not found' });
    }
    console.error(error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

// DELETE /api/plants/:id
export const deletePlant = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    if (isNaN(id)) {
      return res.status(400).json({ message: 'Invalid plant ID' });
    }

    await deletePlantService(id);
    res.status(200).json({ message: 'Plant deleted successfully' });

  } catch (error: any) {
    if (error.code === 'P2025') {
      return res.status(404).json({ message: 'Plant not found' });
    }
    console.error(error);
    res.status(500).json({ message: 'Internal server error' });
  }
};