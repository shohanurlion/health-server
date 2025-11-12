import express from 'express';
import { userRoutes } from '../modules/User/user.routes';
import { AdminRoutes } from '../modules/Admin/admin.routes';
import { authRoutes } from '../modules/Auth/auth.routes';
import { SpecialtiesRoutes } from '../modules/Specialties/specialties.routes';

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
  {
        path: '/specialties',
        route: SpecialtiesRoutes
 }
];

moduleRoutes.forEach(({path, route})=>{
    router.use(path, route);
});

export default router;