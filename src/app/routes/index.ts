import express from 'express';
import { userRoutes } from '../modules/User/user.routes';
import { AdminRoutes } from '../modules/Admin/admin.routes';
import { authRoutes } from '../modules/Auth/auth.routes';
import { SpecialtiesRoutes } from '../modules/Specialties/specialties.routes';
import { DoctorRoutes } from '../modules/Doctor/doctor.routes';
import { PatientRoutes } from '../modules/Patient/patient.route';
import { ScheduleRoutes } from '../modules/Schedule/schedule.routes';
import { DoctorScheduleRoutes } from '../modules/DoctorSchedule/doctorSchedule.routes';
import { AppointmentRoutes } from '../modules/Appointment/appointment.routes';
import { PaymentRoutes } from '../modules/Payment/payment.routes';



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
 },
{
     path: '/doctor',
     route: DoctorRoutes
},
{
    path: '/patient',
    route: PatientRoutes
},
   {
        path: '/schedule',
        route: ScheduleRoutes
    },
     {
        path: '/doctor-schedule',
        route: DoctorScheduleRoutes
    },
      {
        path: '/appointment',
        route: AppointmentRoutes
    },
     {
        path: '/payment',
        route: PaymentRoutes
    }
    
];

moduleRoutes.forEach(({path, route})=>{
    router.use(path, route);
});

export default router;