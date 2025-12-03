import { Router } from 'express';
import { submitForApproval } from '@/controllers/post';
import { authenticate, isWriter } from '@/middleware/auth';
import { validateResource } from '@/middleware/validate-resource';
import { submitForApprovalSchema } from '@/validators/post.validator';

const router: Router = Router();

router.post('/:id/submit', authenticate, isWriter, validateResource(submitForApprovalSchema), submitForApproval);

export default router;
