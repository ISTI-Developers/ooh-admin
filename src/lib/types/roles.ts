export type Permission = {
  permission_id: string
  permission_group: string
  key: string
  label: string
}

export type Role = {
  role_id: string
  name: string
  description: string
  status: number
  date_created: Date
  admin: boolean
  client: boolean
  is_removable: boolean
  permissions: Permission["key"][]
}
export type PermissionGroup = {
  permission_group_id: string
  name: string
  status: boolean
}

export type PermissionGroupActions = PermissionGroup & {
  actions: Pick<Permission, "key" | "label" | "permission_id">[]
}
