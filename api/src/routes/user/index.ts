import { Router } from 'express';
import listRoute from './list';
import getByUsernameRoute from './get-by-username';
import getByIdRoute from './get-by-id';
import updateProfileRoute from './update-profile';
import changeRoleRoute from './change-role';

const router: Router = Router();

router.use(listRoute);
router.use(getByUsernameRoute);
router.use(getByIdRoute);
router.use(updateProfileRoute);
router.use(changeRoleRoute);

export default router;
