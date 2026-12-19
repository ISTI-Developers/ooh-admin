import {
  addMultipleSites,
  addSite,
  getSite,
  getSites,
} from "@/lib/functions/sites"
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { toast } from "sonner"
import { useArea, useCity } from "./use-locations"
import { useCompany } from "./use-companies"
import { createSiteCodeCounters, generateSiteCode } from "@/lib/utils"

export const useSites = () => {
  return useQuery({
    queryKey: ["sites"],
    queryFn: getSites,
  })
}
export const useSite = (site_id?: string) => {
  return useQuery({
    queryKey: ["sites", site_id],
    queryFn: async () => getSite(site_id!),
    enabled: !!site_id,
  })
}

export const useAddSite = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: addSite,
    onSuccess: () => {
      toast.success("Site uploaded successfully.")
      queryClient.invalidateQueries({ queryKey: ["sites"] })
    },
  })
}

export const useBatchUploadSites = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: addMultipleSites,
    onSuccess: (data) => {
      toast.success(data.message)
      queryClient.invalidateQueries({ queryKey: ["sites"] })
    },
  })
}

export const useSiteCode = (
  company_id?: string,
  region?: number,
  city?: number,
  area?: number
) => {
  const { data: sites = [], isLoading: isSitesLoading } = useSites()
  const cityDetails = useCity(region ?? 0, city ?? 0)
  const areaDetails = useArea(city ?? 0, area ?? 0)
  const { data: company, isLoading } = useCompany(company_id)
  const counters = createSiteCodeCounters(
    sites.map(({ site_code }) => ({ site_code }))
  )
  if (
    isLoading ||
    isSitesLoading ||
    !sites ||
    !company ||
    !cityDetails ||
    !areaDetails ||
    !region
  ) {
    return ""
  }

  return generateSiteCode(counters, {
    companyCode: company.code,
    region,
    cityCode: cityDetails.city_code,
    areaCode: areaDetails.code,
  })
}
