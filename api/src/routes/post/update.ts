import { Router } from 'express';
import { update } from '@/controllers/post';
import { authenticate, isWriter } from '@/middleware/auth';
import { validateResource } from '@/middleware/validate-resource';
import { updatePostSchema } from '@/validators/post.validator';

const router: Router = Router();

router.put('/:id', authenticate, isWriter, validateResource(updatePostSchema), update);

export default router;
