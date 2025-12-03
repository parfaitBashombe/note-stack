import { Router } from 'express';
import createRoute from './create';
import listRoute from './list';
import getBySlugRoute from './get-by-slug';
import updateRoute from './update';
import deleteRoute from './delete';

const router: Router = Router();

router.use(listRoute);
router.use(getBySlugRoute);
router.use(createRoute);
router.use(updateRoute);
router.use(deleteRoute);

export default router;
