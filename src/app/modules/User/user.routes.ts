import { NextFunction } from 'express';
import express, { NextFunction, Request, Response } from 'express';
import { userController } from './user.controller';
import auth from '../../Middlewares/auth';
import { UserRole } from '@prisma/client';
import { fileUploader } from '../../../helpars/fileUploader';
import { userValidation } from './user.validation';
import validateRequest from '../../Middlewares/validationRequest';


const router = express.Router();

router.get("/",
   auth(UserRole.SUPER_ADMIN, UserRole.ADMIN),
    userController.getAlldata
  );

router.patch("/update-myprofile",
  auth(UserRole.ADMIN, UserRole.DOCTOR, UserRole.PATIENT, UserRole.SUPER_ADMIN),
  fileUploader.upload.single('file'),
  (req:Request, res:Response, next:NextFunction)=>{
  req.body = JSON.parse(req.body.data)
  return userController.updateProfile(req, res, next)
  }
  
  )

router.get("/me",
  auth(UserRole.ADMIN, UserRole.SUPER_ADMIN, UserRole.DOCTOR, UserRole.PATIENT),
  userController.getMyProfile
)

router.post("/create-admin",
   auth(UserRole.SUPER_ADMIN, UserRole.ADMIN),
    fileUploader.upload.single('file'),
      (req: Request, res: Response, next: NextFunction) => {
        req.body = userValidation.createAdmin.parse(JSON.parse(req.body.data))
        return userController.createAdmin(req, res, next)
    }
    
  );

  router.post("/create-doctor",
      auth(UserRole.SUPER_ADMIN, UserRole.ADMIN),
    fileUploader.upload.single('file'),
    (req: Request, res: Response, next: NextFunction) => {
        req.body = userValidation.createDoctor.parse(JSON.parse(req.body.data))
        
        return userController.createDoctor(req, res, next)
    }
  
  );

  router.post("/create-patient",
      auth(UserRole.SUPER_ADMIN, UserRole.ADMIN, UserRole.DOCTOR),
    fileUploader.upload.single('file'),
    (req: Request, res: Response, next: NextFunction) => {
        req.body = userValidation.createPatient.parse(JSON.parse(req.body.data))
     userController.createPatient(req, res, next)
    });

router.patch("/:id/status",
    auth(UserRole.SUPER_ADMIN, UserRole.ADMIN),
    validateRequest(userValidation.updateStatus),
   userController.changeProfileStatu
  );

export const userRoutes = router;