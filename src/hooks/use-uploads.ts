import { getSiteFiles, getSiteThumbnail, uploadFile } from "@/lib/uploads"
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { toast } from "sonner"

export const useSiteFiles = (site_id?: number) => {
  return useQuery({
    queryKey: ["uploads", "sites", site_id],
    queryFn: async () => getSiteFiles(site_id!),
    enabled: !!site_id,
  })
}

export const useSiteThumbnail = (site_id?: number) => {
  return useQuery({
    queryKey: ["uploads", "sites", "thumbnail", site_id],
    queryFn: () => getSiteThumbnail(site_id!),
    enabled: !!site_id && Number.isSafeInteger(site_id) && site_id > 0,
    staleTime: 5 * 60 * 1000,
    gcTime: 10 * 60 * 1000,
    retry: false,
  })
}

export const useUploadFile = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: uploadFile,
    onSuccess: (data, variables) => {
      toast.success(data.message)
      queryClient.invalidateQueries({
        queryKey: ["uploads", "sites", "thumbnail", variables.site_id],
      })
      queryClient.invalidateQueries({
        queryKey: ["uploads", "sites", variables.site_id],
      })
    },
  })
}
