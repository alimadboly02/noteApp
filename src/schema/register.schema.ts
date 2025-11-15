import * as z from "zod"
export const RegisterSchema= z.object({
    name:z.string().nonempty("Name is required").min(3,"Name must be at least 3 characters").max(20,"Name must be at most 20 characters"),
    email:z.email("Invalid email address").nonempty("Email is required"),
    password:z.string().nonempty("Password is required").min(8,"Password must be at least 8 characters").max(20,"Password must be at most 20 characters").regex(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$ %^&*-]).{8,}$/,"Password must contain at least one uppercase letter, one lowercase letter, one number and one special character"),
    age:z.string().nonempty("Age is required"),
    phone:z.string().nonempty("Phone is required").min(10,"Phone must be at least 10 characters").max(15,"Phone must be at most 15 characters").regex(/^01[0125][0-9]{8}$/,"Phone must contain only numbers"),
})
export type RegisterSchemaType = z.infer<typeof RegisterSchema>
