import { Router } from 'express';
import { refreshToken } from '@/controllers/auth';
import { authenticate } from '@/middleware/auth';

const router: Router = Router();

router.post('/refresh', authenticate, refreshToken);

export default router;
