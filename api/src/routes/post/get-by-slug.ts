import { Router } from 'express';
import { getBySlug } from '@/controllers/post';
import { validateResource } from '@/middleware/validate-resource';
import { getPostBySlugSchema } from '@/validators/post.validator';

const router: Router = Router();

router.get('/slug/:slug', validateResource(getPostBySlugSchema), getBySlug);

export default router;
