import { Router } from 'express';
import { getAllFormations, getFormationById, createFormation } from '../controllers/formation.controller';

const router = Router();

router.get('/', getAllFormations);
router.get('/:id', getFormationById);
router.post('/', createFormation);

export default router;
