import { Router } from 'express';
import { getProjects, getFeaturedProjects, getProjectById } from '../controllers/projectController.js';

const router = Router();

router.get('/', getProjects);
router.get('/featured', getFeaturedProjects);
router.get('/:id', getProjectById);

export default router;
