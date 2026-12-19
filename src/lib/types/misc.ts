export type Type = {
  type_id: number
  name: string
  icon: string
  status: boolean
}

export type ResponseData<T = unknown> = {
  success: boolean
  message: string
  response?: T
}
