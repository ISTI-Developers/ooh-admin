import {
  addCompany,
  getCompanies,
  getCompany,
  updateCompany,
} from "@/lib/functions/companies"
import type { CompanyForm } from "@/lib/schema/company.schema"
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { toast } from "sonner"

export const useCompanies = () => {
  return useQuery({
    queryKey: ["companies"],
    queryFn: getCompanies,
  })
}
export const useCompany = (company_id?: string) => {
  return useQuery({
    queryKey: ["companies", company_id],
    queryFn: async () => getCompany(company_id!),
    enabled: !!company_id,
  })
}

export const useAddCompany = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (data: CompanyForm) => addCompany(data),
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["companies"] })
      toast.success(data.message)
    },
  })
}
export const useUpdateCompany = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({
      company_id,
      data,
    }: {
      company_id: string
      data: Partial<CompanyForm>
    }) => updateCompany(company_id, data),
    onSuccess: (data, company) => {
      toast.success(data.message)
      queryClient.invalidateQueries({
        queryKey: ["companies", company.company_id],
      })
    },
  })
}
