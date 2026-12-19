import { api } from "../axios"
import { type Company, type CompanyForm } from "../schema/company.schema"
import { type ResponseData } from "../types/misc"

export async function getCompanies() {
  const response = await api.get<Company[]>("/company")
  return response.data
}

export async function getCompany(company_id: string) {
  const response = await api.get<Company>(`/company/${company_id}`)
  return response.data
}

export async function addCompany(data: CompanyForm) {
  const response = await api.post<ResponseData<string>>("company", data)
  return response.data
}

export async function updateCompany(
  company_id: string,
  data: Partial<Company>
) {
  const response = await api.put<ResponseData>(`/company/${company_id}`, {
    data,
  })

  return response.data
}
