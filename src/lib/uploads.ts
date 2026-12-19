import { api } from "./axios"
import type { ResponseData } from "./types/misc"
import { type Upload } from "./types/uploads"

export async function getFile(upload_id: string) {
  const response = await api.get<Upload>(`uploads/${upload_id}`)
  return response.data
}
export async function getSiteFiles(site_id: number) {
  const response = await api.get<Upload[]>(`uploads/sites/${site_id}`)
  return response.data
}
export async function getSiteThumbnail(site_id: number) {
  const response = await api.get<Upload>(`uploads/sites/thumbnail/${site_id}`)
  return response.data
}
export async function uploadFile({
  prefix,
  site_code,
  site_id,
  file,
}: {
  prefix: string
  site_code: string
  site_id: number
  file: File
}) {
  const formdata = new FormData()
  formdata.append("file", file)

  const response = await api.post<ResponseData>(
    `uploads/${site_id}`,
    formdata,
    {
      params: {
        prefix,
        site_code,
      },
    }
  )

  return response.data
}
