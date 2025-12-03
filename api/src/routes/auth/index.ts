import { Router } from 'express';
import registerRoute from './register';
import loginRoute from './login';
import profileRoute from './profile';
import refreshTokenRoute from './refresh-token';

const router: Router = Router();

router.use(registerRoute);
router.use(loginRoute);
router.use(profileRoute);
router.use(refreshTokenRoute);

export default router;
