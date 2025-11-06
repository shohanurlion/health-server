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

export const userValidation = {
    createAdmin,
}