import { Request, Response } from "express";
import catchAsync from "../../../shared/catchAsync";
import { IAuthUser } from "../../interfaces/usertype";
import { AppointmentService } from "./appointment.service";
import pick from "../../../shared/pick";
import { appointmentFilterableFields } from "./appointment.constant";


const createAppointment = catchAsync(async (req: Request & { user?: IAuthUser }, res: Response) => {

    const user = req.user;

    const result = await AppointmentService.createAppointment(user as IAuthUser, req.body);
    res.status(200).json({
    success:true,
    message: "Appointment booked successfully!",
    data:result
})

});

const getMyAppointment = catchAsync(async (req: Request & { user?: IAuthUser }, res: Response) => {
    const user = req.user;
    const filters = pick(req.query, ['status', 'paymentStatus']);
    const options = pick(req.query, ['limit', 'page', 'sortBy', 'sortOrder']);

    const result = await AppointmentService.getMyAppointment(user as IAuthUser, filters, options);
    res.status(200).json({
        success:true,
        message: 'My Appointment retrive successfully',
        data:result
    })
});

const getAllFromDB = catchAsync(async (req: Request, res: Response) => {
    const filters = pick(req.query, appointmentFilterableFields)
    const options = pick(req.query, ['limit', 'page', 'sortBy', 'sortOrder']);
    const result = await AppointmentService.getAllFromDB(filters, options);
    res.status(200).json({
    success:true,
    message: 'Appointment retrieval successfully',
    data:result
})

});

export const AppointmentController = {
    createAppointment,
    getMyAppointment,
    getAllFromDB
}