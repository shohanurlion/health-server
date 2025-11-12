import { Request, Response } from "express";
import catchAsync from "../../../shared/catchAsync";
import { SpecialtiesService } from "./specialties.service";


const inserIntoDB = catchAsync(async (req: Request, res: Response) => {
    console.log(req.body)
    const result = await SpecialtiesService.inserIntoDB(req);
  res.status(200).json({
    success:true,
    message:"Creat Specialties Successfulliy",
    data:result
})

});

const getAllFromDB = catchAsync(async (req: Request, res: Response) => {
    const result = await SpecialtiesService.getAllFromDB();
     res.status(200).json({
    success:true,
    message:"Get all Specialties",
    data:result
})
});

const deleteFromDB = catchAsync(async (req: Request, res: Response) => {
    const { id } = req.params;
    const result = await SpecialtiesService.deleteFromDB(id);
    res.status(200).json({
    success:true,
    message:"Specialty deleted successfully",
    data:result
})
});

export const SpecialtiesController = {
    inserIntoDB,
    getAllFromDB,
    deleteFromDB
};