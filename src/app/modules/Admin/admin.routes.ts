import express from 'express';
import { AdminController } from './admin.controller';
import validateRequest from '../../Middlewares/validationRequest';
import { AdminValidation } from './admin.Validation';
import auth from '../../Middlewares/auth';
import { UserRole } from '@prisma/client';
const router = express.Router();

router.get('/',
     auth(UserRole.SUPER_ADMIN, UserRole.ADMIN),
      AdminController.getAllFromDB
    );
router.get('/:id',
     auth(UserRole.SUPER_ADMIN, UserRole.ADMIN),
      AdminController.getAlldataById
    );
router.patch('/:id',
    auth(UserRole.SUPER_ADMIN, UserRole.ADMIN),
    validateRequest(AdminValidation.update),
     AdminController.AdminDataUpade
    );
router.delete('/:id',
    auth(UserRole.SUPER_ADMIN, UserRole.ADMIN),
     AdminController.DeleteAdminById
    );
router.delete('/soft/:id',
    auth(UserRole.SUPER_ADMIN, UserRole.ADMIN),
     AdminController.softDeletedDB
    );

export const AdminRoutes = router;