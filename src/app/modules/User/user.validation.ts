import { Gender, UserStatus } from "@prisma/client";
import { z } from "zod";
const createAdmin = z.object({
    password: z.string().nonempty({
        message: "Password is required!"
    }).min(6, {
        message: "Password must be at least 6 characters long!"
    }),
    admin: z.object({
        name: z.string().nonempty({
            message: "Name is required!"
        }),
        email: z.string().nonempty({
            message: "Email is required!"
        }).email({
            message: "Invalid email address!"
        }),
        contactNumber: z.string().nonempty({
            message: "Contact Number is required!"
        }),
    })
});

const createDoctor = z.object({
    password: z.string().nonempty({
        message: "Password is required!"
    }).min(6, {
        message: "Password must be at least 6 characters long!"
    }),
    doctor: z.object({
        name: z.string().nonempty({
            message: "Name is required!"
        }),
        email: z.string().nonempty({
            message: "Email is required!"
        }).email({
            message: "Invalid email address!"
        }),
        contactNumber: z.string().nonempty({
            message: "Contact Number is required!"
        }),
        address: z.string().optional(),
        registrationNumber: z.string(),
        experience: z.number().optional(),
        gender: z.enum([Gender.MALE, Gender.FEMALE]),
        appointmentFee: z.number().optional(),
        qualification: z.string(),
        currentWorkingPlace: z.string(),
        designation: z.string()
    })
});



const createPatient = z.object({
    password: z.string(),
    patient: z.object({
        email: z.string().nonempty({
            message: "Email is required!"
        }).email({
            message: "Invalid email address!"
        }),
        name: z.string().nonempty({
            message: "Name is required!"
        }),
        contactNumber: z.string().nonempty({
            message: "Contact Number is required!"
        }),
        address: z.string().optional(),
    })
});

const updateStatus = z.object({
    body: z.object({
        status: z.enum([UserStatus.ACTIVE, UserStatus.BLOCKED, UserStatus.DELETED])
    })
})



export const userValidation = {
    createAdmin,
    createDoctor,
    createPatient,
    updateStatus
}