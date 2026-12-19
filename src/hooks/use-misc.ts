import { getTypes } from "@/lib/functions/misc"
import { useQuery, useQueryClient } from "@tanstack/react-query"

export const useTypes = () => {
  return useQuery({
    queryKey: ["types"],
    queryFn: getTypes,
  })
}

export const useType = (id: number) => {
  const queryClient = useQueryClient()
  const { data = [], isLoading } = useTypes()

  if (isLoading) return

  const type = data.find((type) => type.type_id === id)
  if (type) {
    queryClient.setQueryData(["types", id], type)
    return type
  }
}
