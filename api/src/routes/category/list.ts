import { Router } from 'express';
import { list } from '@/controllers/category';

const router: Router = Router();

router.get('/', list);

export default router;
