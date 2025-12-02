import { Router } from 'express';
import {
  getUserById,
  getUserByUsername,
  updateProfile,
  changeUserRole,
  getUsers
} from '@/controllers/user';
import { authenticate, isManager } from '@/middleware/auth';
import { validateResource } from '@/middleware/validate-resource';
import {
  updateUserSchema,
  changeRoleSchema,
  getUserSchema,
  getUserByUsernameSchema
} from '@/validators/user.validator';

const router: Router = Router();

router.get('/', authenticate, isManager, getUsers);
router.get('/users/:username', validateResource(getUserByUsernameSchema), getUserByUsername);
router.get('/:id', validateResource(getUserSchema), getUserById);

router.put(
  '/:id',
  authenticate,
  validateResource(updateUserSchema),
  updateProfile
);

router.put(
  '/:id/role',
  authenticate,
  isManager,
  validateResource(changeRoleSchema),
  changeUserRole
);

export default router;
