import * as z from "zod";

export const registerSchema = z.object({
  name: z
    .string()
    .nonempty("Name is required")
    .min(3, "Name must be at least 3 characters")
    .max(20, "Name must be less than 20 characters"),
  username: z
    .string()
    .nonempty("Username is required")
    .min(3, "Username must be at least 3 characters")
    .max(20, "Username must be less than 20 characters"),
  email: z
    .string()
    .nonempty("Email is required")
    .email("Invalid email address"),
  password: z
    .string()
    .nonempty("Password is required")
    .min(6, "Password must be at least 6 characters")
    .regex(
      /^.{6,}$/,
      "Password must contain at least one letter and one number",
    ),
  rePassword: z.string().nonempty("Confirm password is required"),
  dateOfBirth: z.string().nonempty("Date of birth is required").refine((date) => {
    const today = new Date().getFullYear();
    const birthDate = new Date(date).getFullYear();
    const age = today - birthDate;
    return age >= 18;
  }, " You must be at least 18 years old "
  ),
  gender: z.enum(["male","female"], "Choose male or female")
}).refine((data) => data.password === data.rePassword, {
  message: "Passwords do not match",
  path: ["rePassword"],
})