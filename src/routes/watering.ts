import { Router } from 'express';
import { markPlantWatered, getWateringHistory, getUserWateringHistory } from '../controllers/wateringcontroller';
import Auth from '../auth';
import { asyncHandler } from '../utils/asynHandler';

const router = Router();

// Mark a plant as watered
router.post(
  '/plants/:id/water',
  asyncHandler(Auth),
  asyncHandler(markPlantWatered)
);

// Get watering history of a plant
router.get(
  '/plants/:id/watering-history',
  asyncHandler(Auth),
  asyncHandler(getWateringHistory)
);

router.get(
  '/watering-history',
  asyncHandler(Auth),
  asyncHandler(getUserWateringHistory)
);

export default router;
