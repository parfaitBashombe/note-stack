import { Router } from 'express';
import { remove } from '@/controllers/post';
import { authenticate, isWriter } from '@/middleware/auth';
import { validateResource } from '@/middleware/validate-resource';
import { getPostSchema } from '@/validators/post.validator';

const router: Router = Router();

router.delete('/:id', authenticate, isWriter, validateResource(getPostSchema), remove);

export default router;
