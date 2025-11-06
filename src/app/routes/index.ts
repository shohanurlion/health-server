import express from 'express';
import path from 'path';
import { userRoutes } from '../modules/User/user.routes';
import { AdminRoutes } from '../modules/Admin/admin.routes';
import { authRoutes } from '../modules/Auth/auth.routes';

const router = express.Router();
const moduleRoutes = [
{
    path: '/user',
    route: userRoutes
},
{
    path: '/admin',
    route: AdminRoutes
},
{
    path: '/auth',
    route: authRoutes
},
];

moduleRoutes.forEach(({path, route})=>{
    router.use(path, route);
});

export default router;