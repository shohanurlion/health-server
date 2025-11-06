import { NextFunction, Request, RequestHandler, Response } from 'express';
import { AdminService } from './admin.service';
import pick from '../../../shared/pick';
import { adminFilterableFields } from './admin.constant';
import catchAsync from '../../../shared/catchAsync';

const getAllFromDB = catchAsync(async (req: Request, res: Response, next: NextFunction) => {
  
        // console.log(req.query)
        const filters = pick(req.query, adminFilterableFields);
        const options = pick(req.query, ['limit', 'page', 'sortBy', 'sortOrder'])
        console.log(options)
        const result = await AdminService.getAllFromDB(filters, options)
        res.status(200).json({
            success: true,
            message: "Admin data fetched!",
            meta: result.meta,
            data: result.data
        });   
});

const getAlldataById = catchAsync(async (req: Request, res: Response, next: NextFunction) => {

       const { id } = req.params;
   const result = await AdminService.getAdminById(id)
      res.status(200).json({
            success: true,
            message: "Admin data fetched by ID!",
            data: result
        })
});

const AdminDataUpade = catchAsync(async (req: Request, res: Response, next: NextFunction) => {
const {id} = req.params;
const updateData = req.body;
    const result = await AdminService.adminDataUpdate(id, updateData);
  res.status(200).json({
            success: true,
            message: "Admin data Updated!",
            data: result
        })
});

const DeleteAdminById = catchAsync(async (req: Request, res: Response, next: NextFunction) => {
    const {id} = req.params;
    try{
        const result = await AdminService.DeleteAdminById(id);
      res.status(200).json({
                success: true,
                message: "Admin data Deleted!",
                data: result
            })
    }catch(err){
        next(err);
    }
});

const softDeletedDB = catchAsync( async (req: Request, res: Response, next: NextFunction) => {
    const {id} = req.params;
    try{
        const result = await AdminService.softDeleted(id);
      res.status(200).json({
                success: true,
                message: "Admin data Soft Deleted!",
                data: result
            })
    }catch(err){
        next(err);
    }
});
export const AdminController = {
    getAllFromDB,
    getAlldataById,
    AdminDataUpade,
    DeleteAdminById,
    softDeletedDB
}