import { api } from "../axios"
import { type Role, type PermissionGroupActions } from "../types/roles"
import { type ResponseData } from "../types/misc"

export async function getRoles() {
  const response = await api.get<Pick<Role, "role_id" | "name">[]>("/roles/")
  return response.data
}
export async function getRole(id: string) {
  const response = await api.get<Role>(`/roles/${id}`)
  return response.data
}

export async function updateRoleDetails(
  id: string,
  name: string,
  description: string
) {
  const response = await api.put<ResponseData>(`/roles/${id}`, {
    name,
    description,
  })
  return response.data
}
export async function updateRolePermissions(
  id: string,
  admin: boolean,
  client: boolean,
  permissions: string[]
) {
  const response = await api.put<ResponseData>(
    `/roles/role_permissions/${id}`,
    {
      admin,
      client,
      permissions,
    }
  )
  return response.data
}
export async function getPermissionGroups() {
  const response = await api.get<PermissionGroupActions[]>(
    "/roles/permission_groups"
  )
  return response.data
}

export async function getPermissionGroup(id: string, signal: AbortSignal) {
  const response = await api.get<PermissionGroupActions>(
    `/roles/permission_groups/${id}`,
    {
      signal,
    }
  )
  return response.data
}

export async function addRole(name: string, description: string) {
  const response = await api.post<ResponseData<string>>("/roles/", {
    name,
    description,
  })
  return response.data
}

export async function addPermissionGroup(name: string) {
  const response = await api.post<ResponseData<string>>(
    "/roles/permission_groups",
    {
      name,
    }
  )
  return response.data
}
export async function addPermission(
  permission_group_id: string,
  key: string,
  label: string
) {
  const response = await api.post<ResponseData>(
    `/roles/permissions/${permission_group_id}`,
    {
      key,
      label,
    }
  )
  return response.data
}
export async function editPermissionGroupName(
  permission_group_id: string,
  name: string
) {
  const response = await api.put<ResponseData>(
    `/roles/permission_groups/${permission_group_id}`,
    {
      name,
    }
  )
  return response.data
}
export async function deletePermission(permission_id: string) {
  const response = await api.delete<ResponseData>(
    `/roles/permissions/${permission_id}`
  )
  return response.data
}

export async function deletePermissionGroup(permission_id: string) {
  const response = await api.delete<ResponseData>(
    `/roles/permission_groups/${permission_id}`
  )
  return response.data
}
export async function deleteRole(role_id: string) {
  const response = await api.delete<ResponseData>(`/roles/${role_id}`)
  return response.data
}
