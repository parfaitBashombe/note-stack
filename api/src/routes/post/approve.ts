import { Router } from 'express';
import { approve } from '@/controllers/post';
import { authenticate, isManager } from '@/middleware/auth';
import { validateResource } from '@/middleware/validate-resource';
import { approvePostSchema } from '@/validators/post.validator';

const router: Router = Router();

router.post('/:id/approve', authenticate, isManager, validateResource(approvePostSchema), approve);

export default router;
