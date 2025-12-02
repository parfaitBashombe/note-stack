import { Router } from 'express';
import { register, login, getMe, refreshToken } from '@/controllers/auth';
import { authenticate } from '@/middleware/auth';
import { validateResource } from '@/middleware/validate-resource';
import { registerSchema, loginSchema } from '@/validators/auth.validator';

const router: Router = Router();

router.post('/register', validateResource(registerSchema), register);
router.post('/login', validateResource(loginSchema), login);
router.get('/me', authenticate, getMe);
router.post('/refresh', authenticate, refreshToken);

export default router;
