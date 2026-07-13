import { Router } from 'express';
import { requireAuth } from '../middlewares/auth';
import { getProfile, updateProfile, updateCourseProgress, addXp } from '../controllers/user.controller';

const router = Router();

router.get('/profile', requireAuth, getProfile);
router.put('/profile', requireAuth, updateProfile);
router.post('/progress', requireAuth, updateCourseProgress);
router.post('/xp', requireAuth, addXp);

export default router;
