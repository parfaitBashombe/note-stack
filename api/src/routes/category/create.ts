import { Router } from 'express';
import { create } from '@/controllers/category';
import { authenticate, isManager } from '@/middleware/auth';
import { validateResource } from '@/middleware/validate-resource';
import { createCategorySchema } from '@/validators/category.validator';

const router: Router = Router();

router.post('/', authenticate, isManager, validateResource(createCategorySchema), create);

export default router;
