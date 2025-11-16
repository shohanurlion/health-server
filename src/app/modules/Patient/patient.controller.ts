import { Request, Response } from 'express';
import catchAsync from '../../../shared/catchAsync';
import pick from '../../../shared/pick';
import { patientFilterableFields } from './patient.constants';
import { PatientService } from './patient.services';




const getAllFromDB = catchAsync(async (req: Request, res: Response) => {
  const filters = pick(req.query, patientFilterableFields);
  const options = pick(req.query, ['limit', 'page', 'sortBy', 'sortOrder']);

  const result = await PatientService.getAllFromDB(filters, options);
  res.status(200).json({
    success:true,
    message:"Patient Get Successfull",
    data:result
  })
});

const getByIdFromDB = catchAsync(async (req: Request, res: Response) => {

  const { id } = req.params;
  const result = await PatientService.getByIdFromDB(id);
    res.status(200).json({
    success:true,
    message:"Patient GetbyID FromDB Successfull",
    data:result
  })
});

const updateIntoDB = catchAsync(async (req: Request, res: Response) => {
  const { id } = req.params;
  const result = await PatientService.updateIntoDB(id, req.body);

   res.status(200).json({
    success:true,
    message:"Patient Update Successfull",
    data:result
  })
});

const deleteFromDB = catchAsync(async (req: Request, res: Response) => {
  const { id } = req.params;
  const result = await PatientService.deleteFromDB(id);
   res.status(200).json({
    success:true,
    message:"Patient Deleted Successfull",
    data:result
  })
});

const softDelete = catchAsync(async (req: Request, res: Response) => {
  const { id } = req.params;
  const result = await PatientService.softDelete(id);
   res.status(200).json({
    success:true,
    message:"Soft Deleted Successfull",
    data:result
  })
});

export const PatientController = {
  getAllFromDB,
  getByIdFromDB,
  deleteFromDB,
  softDelete,
 updateIntoDB
};