import { Router } from 'express';
import { register } from '@/controllers/auth';
import { validateResource } from '@/middleware/validate-resource';
import { registerSchema } from '@/validators/auth.validator';

const router: Router = Router();

router.post('/register', validateResource(registerSchema), register);

export default router;
