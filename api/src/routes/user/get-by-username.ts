import { Router } from 'express';
import { getUserByUsername } from '@/controllers/user';
import { validateResource } from '@/middleware/validate-resource';
import { getUserByUsernameSchema } from '@/validators/user.validator';

const router: Router = Router();

router.get('/users/:username', validateResource(getUserByUsernameSchema), getUserByUsername);

export default router;
