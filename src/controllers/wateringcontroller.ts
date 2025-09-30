import { Request, Response } from 'express';
import { 
  markPlantWateredService, 
  getWateringHistoryService, 
  getUserWateringHistoryService
} from '../service/wateringservice';

// POST /api/plants/:id/water
export const markPlantWatered = async (req: Request, res: Response) => {
  try {
    const plantId = Number(req.params.id);
    const userId = Number(req.body.userId); // Or get from auth token
    const { amountLiters, note } = req.body;

    if (isNaN(plantId) || isNaN(userId) || !amountLiters) {
      return res.status(400).json({ message: 'Invalid input' });
    }

    const watering = await markPlantWateredService(plantId, userId, amountLiters, note);
    res.status(201).json({
      message: 'Plant watered successfully',
      plantName: watering.plantName,
      watering,
    });
  } catch (error: any) {
    if (error.message === 'Plant not found') {
      return res.status(404).json({ message: 'Plant not found' });
    }
    console.error(error);
    res.status(500).json({ message: 'Internal server error' });
  }
};


// GET /api/plants/:id/watering-history
export const getWateringHistory = async (req: Request, res: Response) => {
  try {
    const plantId = Number(req.params.id);
    if (isNaN(plantId)) {
      return res.status(400).json({ message: 'Invalid plant ID' });
    }

    const history = await getWateringHistoryService(plantId);

    // Map to include plantName at top level of each record
    const formattedHistory = history.map(record => ({
      id: record.id,
      plantId: record.plantId,
      plantName: record.plant.name,
      userId: record.userId,
      date: record.date,
      amountLiters: record.amountLiters,
      note: record.note,
    }));

    res.json(formattedHistory);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Internal server error' });
  }
};


// GET /api/watering-history
export const getUserWateringHistory = async (req: Request, res: Response) => {
  try {
    const userIdStr = req.user?.id; 
    if (!userIdStr) {
      return res.status(401).json({ message: 'Unauthorized' });
    }

    const userId = Number(userIdStr); 
    if (isNaN(userId)) {
      return res.status(400).json({ message: 'Invalid user ID' });
    }

    const history = await getUserWateringHistoryService(userId);

    const formattedHistory = history.map(record => ({
      id: record.id,
      plantId: record.plantId,
      plantName: record.plant.name,
      date: record.date,
      amountLiters: record.amountLiters,
      note: record.note,
    }));

    res.json(formattedHistory);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Internal server error' });
  }
};



