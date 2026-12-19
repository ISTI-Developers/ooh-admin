import { toast } from "sonner"
import type { SiteForm } from "./schema/sites.schema"
import * as XLSX from "xlsx"

export { cn } from "cn"

export function isRoot(url: string) {
  return url === "/"
}

export function formatNumber(
  number: string | number,
  options?: Intl.NumberFormatOptions
) {
  if (isNaN(Number(number))) {
    throw new Error("Number cannot be parsed.")
  }
  return Intl.NumberFormat("en-PH", {
    style: "currency",
    currency: "PHP",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
    ...options,
  }).format(Number(number))
}

type Accessor<T, TValue> = keyof T | ((item: T) => TValue)

export function createOptions<T, TValue = string>(
  data: T[],
  labelAccessor: Accessor<T, string>,
  valueAccessor: Accessor<T, TValue>
) {
  const getValue = <V>(item: T, accessor: Accessor<T, V>): V => {
    return typeof accessor === "function"
      ? accessor(item)
      : (item[accessor] as V)
  }

  return data.map((item) => ({
    label: String(getValue(item, labelAccessor)),
    value: getValue(item, valueAccessor),
  }))
}
export function capitalize(text: string, separator: string = " "): string {
  return text
    .split(separator)
    .map((word) =>
      word.length > 0 ? word.charAt(0).toUpperCase() + word.slice(1) : word
    )
    .join(" ")
}

export const createSiteCodeCounters = (sites: { site_code: string }[]) => {
  const counters = new Map<string, number>()

  for (const site of sites) {
    const match = site.site_code.match(/^(.*?)(\d{4})$/)

    if (!match) continue

    const prefix = match[1]
    const number = Number(match[2])

    const current = counters.get(prefix) ?? 0

    if (number > current) {
      counters.set(prefix, number)
    }
  }

  return counters
}

interface GenerateSiteCodeParams {
  companyCode: string
  region: number
  cityCode: string
  areaCode: string
}

export const generateSiteCode = (
  counters: Map<string, number>,
  { companyCode, region, cityCode, areaCode }: GenerateSiteCodeParams
) => {
  const prefix = `${companyCode}-${region}${cityCode}${areaCode}`

  const current = counters.get(prefix) ?? 0
  const next = current + 1

  counters.set(prefix, next)

  return `${prefix}${String(next).padStart(4, "0")}`
}

type ProcessedExcel = Omit<SiteForm, "site_code" | "company_id" | "type"> & {
  type: string
}
export const processExcelData = (data: ArrayBuffer): ProcessedExcel[] => {
  const workbook = XLSX.read(data, { type: "array" })
  const sheet = workbook.Sheets["sites"]

  const json: (string | number)[][] = XLSX.utils.sheet_to_json(sheet, {
    header: 1,
    defval: null,
  })

  if (!/SITES/.test(json[0][0].toString())) {
    toast.error("You have uploaded a wrong file. Please try again.")
    throw new Error("ERR: WRONG_EXCEL_FILE")
  }

  const siteRows = json.filter(
    (row, index) =>
      index !== 0 && row.some((value) => value !== null && value !== 0)
  )

  const headers = siteRows[0].map((row) => row.toString().toLowerCase())
  const sitesArray = siteRows.slice(1)

  if (sitesArray.length === 0) {
    toast.error("You have uploaded an empty excel file. Please try again.")
    throw new Error("ERR: EMPTY_EXCEL_FILE")
  }

  const sites = sitesArray.map((row) =>
    Object.fromEntries(
      headers.map((header, index) => [String(header), row[index] ?? null])
    )
  )

  return sites.map((site) => {
    return {
      region: Number(site.division_id),
      city: Number(site.city_id),
      area: Number(site.area_id),
      address: String(site["full address"] ?? ""),
      type: String(site.type),
      board_facing: String(site["board facing"])
        .replace(/facing/gi, "")
        .trim(),
      bound: String(site.bound ?? ""),
      size: String(site.size),
      srp: Number(site.srp),
      latitude: Number(site.latitude),
      longitude: Number(site.longitude),
      traffic_count: Number(site["traffic count"]),
      vicinity_population: Number(site["vicinity population"]),
      ideal_view: String(site["ideal view"]),
    }
  })
}
