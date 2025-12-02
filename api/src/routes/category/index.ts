import { Router } from 'express';
import { create, list, getBySlug, update, remove } from '@/controllers/category';
import { authenticate, isManager } from '@/middleware/auth';
import { validateResource } from '@/middleware/validate-resource';
import {
  createCategorySchema,
  updateCategorySchema,
  getCategoryBySlugSchema
} from '@/validators/category.validator';

const router: Router = Router();

// Public routes
router.get('/', list);
router.get('/:slug', validateResource(getCategoryBySlugSchema), getBySlug);

// Protected routes (Manager/Admin only)
router.post('/', authenticate, isManager, validateResource(createCategorySchema), create);
router.put('/:id', authenticate, isManager, validateResource(updateCategorySchema), update);
router.delete('/:id', authenticate, isManager, remove);

export default router;
