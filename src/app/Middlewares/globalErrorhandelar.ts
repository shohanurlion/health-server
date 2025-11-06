import { NextFunction, Request, Response } from "express";
import httpStatus from "http-status";

const globalErrorHandel =(err:any, req:Request, res:Response, next: NextFunction)=>{
     res.status(httpStatus.INTERNAL_SERVER_ERROR).json({
        success: false,
        message: err.message || "Something went wrong!",
        error: err
    })
};

export default globalErrorHandel;