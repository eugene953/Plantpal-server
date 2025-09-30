import { Router } from 'express';
import { createPlant, deletePlant, getAllPlants, getPlantById, updatePlant } from '../controllers/plantController';
import Auth from '../auth';
import { asyncHandler } from '../utils/asynHandler';
import { upload, uploadToCloudinary } from '../utils/Cloudinary';


const router = Router();

// Create plant with image
router.post(
  '/plants',
  asyncHandler(Auth),
  upload.single('image'),         // Multer middleware
  asyncHandler(uploadToCloudinary), // Upload image to Cloudinary
  asyncHandler(createPlant)
);

// GET all plants
router.get('/plants', 
  asyncHandler(Auth),
   asyncHandler(getAllPlants));


// Get plant by ID
router.get('/plants/:id', 
  asyncHandler(Auth),
   asyncHandler(getPlantById));


   // UPDATE plant by ID (with optional image upload)
router.put(
  '/plants/:id',
  asyncHandler(Auth),
  upload.single('image'),
  asyncHandler(uploadToCloudinary),
  asyncHandler(updatePlant)
);

// DELETE plant by ID
router.delete(
  '/plants/:id',
  asyncHandler(Auth),
  asyncHandler(deletePlant)
);

export default router;
