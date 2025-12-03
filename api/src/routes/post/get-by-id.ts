import { Router } from 'express';
import { getById } from '@/controllers/post';
import { authenticate } from '@/middleware/auth';
import { validateResource } from '@/middleware/validate-resource';
import { getPostSchema } from '@/validators/post.validator';

const router: Router = Router();

router.get('/:id', authenticate, validateResource(getPostSchema), getById);

export default router;
