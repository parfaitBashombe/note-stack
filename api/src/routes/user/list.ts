import { Router } from 'express';
import { getUsers } from '@/controllers/user';
import { authenticate, isManager } from '@/middleware/auth';

const router: Router = Router();

router.get('/', authenticate, isManager, getUsers);

export default router;
