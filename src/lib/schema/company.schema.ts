import z from "zod"

export const companySchema = z.object({
  company_id: z.string(),
  name: z.string(),
  code: z.string(),
  address: z.string(),
  email_address: z.string(),
  telephone: z.string(),
  created_at: z.iso.datetime(),
  updated_at: z.iso.datetime(),
  status: z.boolean(),
})

export const companyFormSchema = companySchema
  .pick({
    name: true,
    code: true,
    address: true,
    email_address: true,
    telephone: true,
    status: true,
  })
  .extend({
    name: z.string().trim().min(1, "Company name is required"),
    code: z.string().trim().min(1, "Company code is required"),
    address: z.string().trim().min(1, "Address is required"),
    email_address: z.email("Enter a valid email address").trim(),
    telephone: z.string().trim().min(1, "Telephone number is required"),
    status: z.boolean().optional(),
  })

export type Company = z.infer<typeof companySchema>
export type CompanyForm = z.infer<typeof companyFormSchema>
