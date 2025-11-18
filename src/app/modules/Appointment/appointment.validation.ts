import { z } from 'zod';

const createAppointment = z.object({
    body: z.object({
        doctorId: z.string().nonempty("Doctor Id is required!"),
        scheduleId: z.string().nonempty("Doctor schedule id is required!")
    })
});

export const AppointmentValidation = {
    createAppointment
};