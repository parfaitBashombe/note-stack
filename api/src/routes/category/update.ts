import { Router } from 'express';
import { update } from '@/controllers/category';
import { authenticate, isManager } from '@/middleware/auth';
import { validateResource } from '@/middleware/validate-resource';
import { updateCategorySchema } from '@/validators/category.validator';

const router: Router = Router();

router.put('/:id', authenticate, isManager, validateResource(updateCategorySchema), update);

export default router;
