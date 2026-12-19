import { api } from "../axios"
import {
  type UserSchema,
  type UserPreview,
  type UserFormSchema,
} from "../schema/users.schema"
import { type ResponseData } from "../types/misc"
import type { User } from "../types/user"

export async function getUsers() {
  const response = await api.get<UserPreview[]>("/user")
  return response.data
}
export async function getMe() {
  const response = await api.get<User>(`/user/me`)
  return response.data
}
export async function getUser(account_id: string) {
  const response = await api.get<UserSchema>(`/user/${account_id}`)
  return response.data
}
export async function getCompanyMembers(company_id: string) {
  const response = await api.get<UserSchema[]>(`/user/companies/${company_id}`)
  return response.data
}
export async function addUser(data: UserFormSchema) {
  const response = await api.post<ResponseData>("/user/", data)
  return response.data
}
export async function updateUser(
  account_id: string,
  data: Partial<UserSchema>,
  table: string
) {
  const response = await api.put<ResponseData>(`/user/${account_id}`, {
    data,
    table,
  })

  return response.data
}
