import { Router } from 'express';
import { getUserById } from '@/controllers/user';
import { validateResource } from '@/middleware/validate-resource';
import { getUserSchema } from '@/validators/user.validator';

const router: Router = Router();

router.get('/:id', validateResource(getUserSchema), getUserById);

export default router;
