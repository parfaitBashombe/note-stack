import { Router } from 'express';
import { list } from '@/controllers/post';

const router: Router = Router();

router.get('/', list);

export default router;
