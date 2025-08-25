import {z} from "zod"

export const signInSchema = z.object({
    intentifier: z.string(),
    password: z.string().min(6, {message: "Password must be 6 characters."})
})