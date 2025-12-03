import { Router } from 'express';
import createRoute from './create';
import listRoute from './list';
import getBySlugRoute from './get-by-slug';
import getByIdRoute from './get-by-id';
import updateRoute from './update';
import deleteRoute from './delete';
import submitForApprovalRoute from './submit-for-approval';
import approveRoute from './approve';
import rejectRoute from './reject';

const router: Router = Router();

// Combine all post routes
router.use(listRoute);
router.use(getBySlugRoute);
router.use(createRoute);
router.use(getByIdRoute);
router.use(updateRoute);
router.use(deleteRoute);
router.use(submitForApprovalRoute);
router.use(approveRoute);
router.use(rejectRoute);

export default router;
