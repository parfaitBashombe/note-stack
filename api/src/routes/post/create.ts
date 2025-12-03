import { Router } from 'express';
import { create } from '@/controllers/post';
import { authenticate, isWriter } from '@/middleware/auth';
import { validateResource } from '@/middleware/validate-resource';
import { createPostSchema } from '@/validators/post.validator';

const router: Router = Router();

router.post('/', authenticate, isWriter, validateResource(createPostSchema), create);

export default router;
