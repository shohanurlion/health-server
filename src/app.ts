import httpStatus from "http-status";
import express, { Application, NextFunction, Request, Response } from 'express';
import cors from 'cors';
import { userRoutes } from './app/modules/User/user.routes';
import { AdminRoutes } from './app/modules/Admin/admin.routes';
import globalErrorHandel from './app/Middlewares/globalErrorhandelar';
import router from './app/routes';
import cookieParser from 'cookie-parser';



const app: Application = express();
app.use(cors());

//parser
app.use(cookieParser())
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/', (req: Request, res: Response) => {
    res.send({
        Message: "Ph health care server.."
    })
});

app.use('/api/v1', router) 

app.use(globalErrorHandel);
app.use((req: Request, res: Response, next: NextFunction) => {
    res.status(httpStatus.NOT_FOUND).json({
        success: false,
        message: "Not Found",
        error: {
            path: req.originalUrl,
            message: "The requested URL was not found on this server."
        }
    });
});

export default app;