import { Router } from 'express';
import { chatAssistant, explainCode, generateExercise, correctProject } from '../controllers/ai.controller';

const router = Router();

router.post('/chat', chatAssistant);
router.post('/explain', explainCode);
router.post('/exercise', generateExercise);
router.post('/correct', correctProject);

export default router;
