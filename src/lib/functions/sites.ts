import { api } from "../axios"
import { type Site, type SiteValues } from "../schema/sites.schema"

export async function getSites() {
  const response = await api.get<Site[]>("/sites")
  return response.data
}
export async function getSite(id: string) {
  const response = await api.get<Site>(`/sites/${id}`)
  return response.data
}
export async function addSite(data: SiteValues) {
  const response = await api.post("/sites", data)
  return response.data
}
export async function addMultipleSites(data: SiteValues[]) {
  // const values = data.map((item) => Object.values(item))
  const response = await api.post("/sites/batch", data)
  return response.data
}
export async function updateSite() {}
export async function deleteSite() {}
