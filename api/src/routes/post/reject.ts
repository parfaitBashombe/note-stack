import { Router } from 'express';
import { reject } from '@/controllers/post';
import { authenticate, isManager } from '@/middleware/auth';
import { validateResource } from '@/middleware/validate-resource';
import { rejectPostSchema } from '@/validators/post.validator';

const router: Router = Router();

router.post('/:id/reject', authenticate, isManager, validateResource(rejectPostSchema), reject);

export default router;
