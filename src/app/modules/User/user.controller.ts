import { Request, Response } from "express";
import { userService } from "./user.sevice";
import catchAsync from "../../../shared/catchAsync";
import { userFilterableFields } from "./user.constant";
import pick from "../../../shared/pick";
import { IAuthUser } from "../../interfaces/usertype";

const createAdmin = async (req: Request, res: Response) => {

    try {
        //console.log(req.body);
        const result = await userService.createAdmin(req);
        res.status(200).json({
            success: true,
            message: "Admin Created successfuly!",
            data: result
        })
    }
    catch (err) {
        res.status(500).json({
            success: false,
            message: err?.name || "Something went wrong",
            error: err
        })
    }
};

const createDoctor = catchAsync(async (req: Request, res: Response) => {
    const result = await userService.createDoctor(req);
    res.status(200).json({
        success: true,
        message: "Doctor Created successfuly!",
        data: result
    })
});

const createPatient = catchAsync(async (req: Request, res: Response) => {
    const result = await userService.createPatient(req);
    res.status(200).json({
        success: true,
        message: "Patient Created successfuly!",
        data: result
    })
});

const getAlldata = catchAsync(async (req: Request, res: Response) => {
      const filters = pick(req.query, userFilterableFields);
    const options = pick(req.query, ['limit', 'page', 'sortBy', 'sortOrder'])
    const result = await userService.getAlldata( filters, options );
    res.status(200).json({
        success: true,
        message: "Data fetched successfully!",
        data: result
    })
});

const changeProfileStatu = catchAsync(async (req: Request, res: Response) => {
    const {id}= req.params;
    const result = await userService.chnageProfileStatus(id, req.body)
    res.status(200).json({
        success: true,
        message: "Change profile Status successfully!",
        data: result
    })
});

const getMyProfile = catchAsync(async (req: Request & { user:any }, res: Response)=>{
 
    const result = await userService.getMyProfile(req.user)
    res.status(200).json({
        success:true,
        message:"Get My all Profile Information",
        data: result
    })
});
const updateProfile = catchAsync(async (req: Request & { user?: IAuthUser }, res: Response)=>{
const user = req.user
const result = await userService.updateprofile(user as IAuthUser, req);
res.status(200).json({
    success:true,
    message:"Profile Update Successfulliy",
    data:result
})
})


export const userController = {
    createAdmin,
    createDoctor,
    getAlldata,
    createPatient,
    changeProfileStatu,
    getMyProfile,
    updateProfile
}