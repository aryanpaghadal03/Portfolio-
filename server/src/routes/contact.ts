import { Router } from 'express';
import { submitContactMessage } from '../controllers/contactController.js';
import { validateBody } from '../middleware/validate.js';
import { contactCreateSchema } from '../utils/validators.js';

const router = Router();

router.post('/', validateBody(contactCreateSchema), submitContactMessage);

export default router;
