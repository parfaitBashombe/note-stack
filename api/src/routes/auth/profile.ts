import { Router } from 'express';
import { getMe } from '@/controllers/auth';
import { authenticate } from '@/middleware/auth';

const router: Router = Router();

router.get('/me', authenticate, getMe);

export default router;
