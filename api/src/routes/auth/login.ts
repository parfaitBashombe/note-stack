import { Router } from 'express';
import { login } from '@/controllers/auth';
import { validateResource } from '@/middleware/validate-resource';
import { loginSchema } from '@/validators/auth.validator';

const router: Router = Router();

router.post('/login', validateResource(loginSchema), login);

export default router;
