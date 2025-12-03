import { Router } from 'express';
import { changeUserRole } from '@/controllers/user';
import { authenticate, isManager } from '@/middleware/auth';
import { validateResource } from '@/middleware/validate-resource';
import { changeRoleSchema } from '@/validators/user.validator';

const router: Router = Router();

router.put('/:id/role', authenticate, isManager, validateResource(changeRoleSchema), changeUserRole);

export default router;
