import {
  addUser,
  getCompanyMembers,
  getMe,
  getUser,
  getUsers,
  updateUser,
} from "@/lib/functions/users"
import type { UserSchema } from "@/lib/schema/users.schema"
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { toast } from "sonner"

export const useUsers = () =>
  useQuery({
    queryKey: ["users"],
    queryFn: getUsers,
  })

export const useMe = () => useQuery({
  queryKey: ['me'],
  queryFn: getMe,
  staleTime: 10 * 60 * 1000
})
export const useUser = (account_id?: string) =>
  useQuery({
    queryKey: ["users", account_id],
    queryFn: () => getUser(account_id!),
    enabled: !!account_id,
  })

export const useCompanyMembers = (company_id: string) =>
  useQuery({
    queryKey: ["users", "company", company_id],
    queryFn: () => getCompanyMembers(company_id),
    enabled: !!company_id,
  })

export const useUpdateUser = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({
      account_id,
      data,
      table,
    }: {
      account_id: string
      data: Partial<UserSchema>
      table: string
    }) => updateUser(account_id, data, table),
    onSuccess: (data, user) => {
      if (user.data.company_id) {
        toast.success("Company members have been updated.")
        queryClient.invalidateQueries({
          queryKey: ["companies", user.data.company_id],
        })
      } else {
        toast.success(data.message)
      }
      queryClient.invalidateQueries({ queryKey: ["users"] })
      queryClient.invalidateQueries({ queryKey: ["users", user.account_id] })
    },
  })
}

export const useAddUser = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: addUser,
    onSuccess: (data) => {
      toast.success(data.message)
      queryClient.invalidateQueries({ queryKey: ["users"] })
    },
  })
}
