import { NextFunction, Request, Response } from "express";
import { ZodObject } from "zod";

const validateRequest = (schema: ZodObject) => async (req: Request , res: Response, next: NextFunction) => {
    try {
        schema.parse({ 
            body: req.body,
        });
    return next();
    } catch (err) {
        next(err);
    }
};

export default validateRequest;