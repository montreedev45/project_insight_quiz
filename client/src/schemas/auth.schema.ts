import { z } from 'zod'

export const LoginSchema = z.object({
    email: z.string().email("Invalid email format."),
    password: z.string().min(6, "Password must be at least 6 characters.")
})

export const RegisterSchema = z
  .object({
    email: z.string().email("Invalid email format."),
    role: z.enum(["TEACHER", "STUDENT"]),
    password: z.string().min(6, "Password must be at least 6 characters."),
    confirmPassword: z
      .string()
      .min(6, "Confirm password must be at least 6 characters."),
    firstName: z
      .string()
      .trim()
      .min(2, "First name must be at least 2 characters.")
      .max(100, "First name must be at most 100 characters."),
    lastName: z
      .string()
      .trim()
      .min(2, "Last name must be at least 2 characters.")
      .max(100, "Last name must be at most 100 characters."),
    institution_id: z
      .string()
      .min(1, "Please select an institution.")
      .max(100),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Password or Confirm password do not match",
    path: ["confirmPassword"],
  });


//payload
export type LoginPayload = z.infer<typeof LoginSchema>;
export type RegisterPayload = z.infer<typeof RegisterSchema>;
export type RegisterRequestPayload = Omit<RegisterPayload, "confirmPassword">;
