import { NextFunction, Request, RequestHandler, Response } from 'express';
import httpStatus from 'http-status';
import catchAsync from '../../../shared/catchAsync';
import { DoctorService } from './doctor.service';
import pick from '../../../shared/pick';
import { doctorFilterableFields } from './doctor.constants';

const getAllFromDB = catchAsync(async (req: Request, res: Response) => {
    const filters = pick(req.query, doctorFilterableFields);
    const options = pick(req.query, ['limit', 'page', 'sortBy', 'sortOrder']);
    const result = await DoctorService.getAllFromDB(filters, options);
    res.status(200).json({
    success:true,
    message:"Doctors retrieval successfully",
    data:result
});
});

const getByIdFromDB = catchAsync(async (req: Request, res: Response) => {
    const { id } = req.params;
    const result = await DoctorService.getByIdFromDB(id);
     res.status(200).json({
    success:true,
    message:"Doctors retrieval successfully",
    data:result
});
});

const updateIntoDB = catchAsync(async (req: Request, res: Response) => {

    const { id } = req.params;
    const result = await DoctorService.updateIntoDB(id, req.body);

      res.status(200).json({
    success:true,
    message:"Doctor data updated!",
    data:result
});
});

const deleteFromDB = catchAsync(async (req: Request, res: Response) => {
    const { id } = req.params;
    const result = await DoctorService.deleteFromDB(id);
     res.status(200).json({
    success:true,
    message:"Doctor deleted successfull",
    data:result
    });
});


const softDelete = catchAsync(async (req: Request, res: Response) => {
    const { id } = req.params;
    const result = await DoctorService.softDelete(id);
    res.status(200).json({
    success:true,
    message:"Doctor soft deleted successfully",
    data:result
    });
});


export const DoctorController = {
    updateIntoDB,
    getAllFromDB,
    getByIdFromDB,
    deleteFromDB,
    softDelete
}