import { Router } from 'express';
import { updateProfile } from '@/controllers/user';
import { authenticate } from '@/middleware/auth';
import { validateResource } from '@/middleware/validate-resource';
import { updateUserSchema } from '@/validators/user.validator';

const router: Router = Router();

router.put('/:id', authenticate, validateResource(updateUserSchema), updateProfile);

export default router;
