import {
  addPermission,
  addPermissionGroup,
  addRole,
  deletePermission,
  deletePermissionGroup,
  deleteRole,
  editPermissionGroupName,
  getPermissionGroup,
  getPermissionGroups,
  getRole,
  getRoles,
  updateRoleDetails,
  updateRolePermissions,
} from "@/lib/functions/roles"
import {
  keepPreviousData,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query"
import { toast } from "sonner"
import { useMe } from "./use-users"

export const useRoles = () => {
  return useQuery({
    queryKey: ["roles"],
    queryFn: getRoles,
    placeholderData: keepPreviousData,
  })
}
export const useRole = (id?: string) => {
  return useQuery({
    queryKey: ["roles", id],
    queryFn: () => getRole(id!),
    placeholderData: keepPreviousData,
    enabled: !!id,
  })
}
export const usePermissionGroups = () => {
  return useQuery({
    queryKey: ["permission-groups"],
    queryFn: getPermissionGroups,
    placeholderData: keepPreviousData,
  })
}
export const usePermissionGroup = (id?: string) => {
  return useQuery({
    queryKey: ["permission-groups", id],
    queryFn: ({ signal }) => getPermissionGroup(id!, signal),
    enabled: !!id,
    placeholderData: keepPreviousData,
  })
}

export const useAddRole = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async ({
      name,
      description,
    }: {
      name: string
      description: string
    }) => addRole(name, description),
    onSuccess: (data) => {
      toast.success(data.message)
      queryClient.invalidateQueries({ queryKey: ["roles"] })
    },
  })
}

export const useAddPermissionGroup = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async (name: string) => addPermissionGroup(name),
    onSuccess: (data) => {
      toast.success(data.message)
      queryClient.invalidateQueries({ queryKey: ["permission-groups"] })
    },
  })
}

export const useAddPermission = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async ({
      permission_group_id,
      key,
      label,
    }: {
      permission_group_id: string
      key: string
      label: string
    }) => addPermission(permission_group_id, key, label),
    onSuccess: (data) => {
      toast.success(data.message)
      queryClient.invalidateQueries({ queryKey: ["permission-groups"] })
    },
  })
}

export const useUpdateRoleDetails = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async ({
      role_id,
      name,
      description,
    }: {
      role_id: string
      name: string
      description: string
    }) => updateRoleDetails(role_id, name, description),
    onSuccess: (data, { role_id }) => {
      toast.success(data.message)
      queryClient.invalidateQueries({ queryKey: ["roles"] })
      queryClient.invalidateQueries({ queryKey: ["roles", role_id] })
    },
  })
}

export const useUpdateRolePermissions = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async ({
      role_id,
      permissions,
      client,
      admin,
    }: {
      role_id: string
      permissions: string[]
      admin: boolean
      client: boolean
    }) => updateRolePermissions(role_id, admin, client, permissions),
    onSuccess: (data, { role_id }) => {
      toast.success(data.message)
      queryClient.invalidateQueries({ queryKey: ["roles", role_id] })
      queryClient.invalidateQueries({ queryKey: ["me"] })
    },
  })
}

export const useEditPermissionGroupName = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async ({
      permission_group_id,
      name,
    }: {
      permission_group_id: string
      name: string
    }) => editPermissionGroupName(permission_group_id, name),
    onSuccess: (data) => {
      toast.success(data.message)
      queryClient.invalidateQueries({ queryKey: ["permission-groups"] })
    },
  })
}
export const useDeletePermission = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async (permission_id: string) =>
      deletePermission(permission_id),
    onSuccess: (data) => {
      toast.success(data.message)
      queryClient.invalidateQueries({ queryKey: ["permission-groups"] })
    },
  })
}
export const useDeletePermissionGroup = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async (permission_id: string) =>
      deletePermissionGroup(permission_id),
    onSuccess: (data) => {
      toast.success(data.message)
      queryClient.invalidateQueries({ queryKey: ["permission-groups"] })
    },
  })
}

export const useDeleteRole = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async (role_id: string) => deleteRole(role_id),
    onSuccess: (data, role_id) => {
      toast.success(data.message)
      queryClient.invalidateQueries({ queryKey: ["roles"] })
      queryClient.removeQueries({ queryKey: ["roles", role_id] })
    },
  })
}

export const useUserPermissions = () => {
  const { data: user, isLoading } = useMe()
  return { permissions: user?.permissions ?? [], isLoading }
}

type SinglePermissionResult = {
  access: boolean
  isLoading: boolean
}

type MultiplePermissionResult<T extends string> = {
  access: Record<T, boolean>
  isLoading: boolean
}

export function usePermission<T extends string>(
  permission: T
): SinglePermissionResult

export function usePermission<T extends string>(
  permission: readonly T[]
): MultiplePermissionResult<T>

export function usePermission<T extends string>(
  permission: T | readonly T[]
): SinglePermissionResult | MultiplePermissionResult<T> {
  const { permissions, isLoading } = useUserPermissions()

  if (Array.isArray(permission)) {
    return {
      access: Object.fromEntries(
        permission.map((perm) => [perm, permissions.includes(perm)])
      ) as Record<T, boolean>,
      isLoading,
    }
  }

  return {
    access: permissions.includes(permission as T),
    isLoading,
  }
}
