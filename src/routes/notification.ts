import { Router } from 'express';
import { getNotifications } from '../controllers/notificationController';
import Auth from '../auth';
import { asyncHandler } from '../utils/asynHandler';

const router = Router();

// GET /api/notifications/:userId
router.get('/notifications/:userId', 
    asyncHandler(Auth), 
    asyncHandler(getNotifications));

export default router;
