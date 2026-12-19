import { z } from "zod"

export const userSchema = z.object({
  account_id: z.string().trim().min(1, "Account ID is required"),

  first_name: z.string().trim().min(1, "First name is required"),
  last_name: z.string().trim().min(1, "Last name is required"),

  username: z.string().trim().min(1, "Username is required"),
  email_address: z.email().trim().toLowerCase(),

  phone: z.string().trim().optional().or(z.literal("")),

  position: z.string().trim().optional().or(z.literal("")),

  company_id: z.string().trim().optional().or(z.literal("")).nullable(),

  role_id: z.string().trim().min(1, "Role is required"),

  status: z.number().int().optional(),
})
export const userForm = userSchema.pick({
  first_name: true,
  last_name: true,
  email_address: true,
  company_id: true,
  position: true,
  phone: true,
  role_id: true,
})
export type UserFormSchema = z.infer<typeof userForm>
export type UserSchema = z.infer<typeof userSchema>

export type UserPreview = Pick<
  UserSchema,
  | "account_id"
  | "first_name"
  | "last_name"
  | "email_address"
  | "role_id"
  | "company_id"
> & { status: number }
