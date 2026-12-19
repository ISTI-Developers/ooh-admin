import { api } from "../axios"
import type { Type } from "../types/misc"
import { BanIcon, CheckCircle2Icon, Clock3Icon, UserRoundXIcon } from "lucide-react"
import type { LucideIcon } from "lucide-react"

export async function getTypes() {
  const response = await api.get<Type[]>("/misc/types")
  return response.data
}

const statusMap = new Map<number, { label: string; className: string; icon: LucideIcon }>([
  [0, { label: "Terminated", className: "bg-red-500/10 text-red-700 dark:text-red-400", icon: UserRoundXIcon }],
  [1, { label: "Active", className: "bg-green-500/10 text-green-700 dark:text-green-400", icon: CheckCircle2Icon }],
  [2, { label: "Disabled", className: "bg-muted text-muted-foreground", icon: BanIcon }],
  [3, { label: "Pending Activation", className: "bg-amber-500/10 text-amber-700 dark:text-amber-400", icon: Clock3Icon }],
])

export const getStatus = (status: number) => {
  const result = statusMap.get(status)
  if (!result) {
    throw new Error("Status Not Found.")
  }
  return result
}
