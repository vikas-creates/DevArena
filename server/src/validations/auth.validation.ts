import {z} from "zod";

export const userRegistrationSchema = z.object({
    firstName: z.string().min(1),
    lastName: z.string().min(1),
    mobileNumber: z.string().min(10).max(15).optional(),
    gender: z.enum(['male', 'female', 'other']).optional(),
    email: z.email(),
    password: z.string().min(6)
});

export const userLoginSchema = z.object({
    email: z.email(),
    password: z.string().min(6)
});
