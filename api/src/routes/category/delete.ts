import { Router } from 'express';
import { remove } from '@/controllers/category';
import { authenticate, isManager } from '@/middleware/auth';

const router: Router = Router();

router.delete('/:id', authenticate, isManager, remove);

export default router;
