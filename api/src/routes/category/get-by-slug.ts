import { Router } from 'express';
import { getBySlug } from '@/controllers/category';
import { validateResource } from '@/middleware/validate-resource';
import { getCategoryBySlugSchema } from '@/validators/category.validator';

const router: Router = Router();

router.get('/:slug', validateResource(getCategoryBySlugSchema), getBySlug);

export default router;
