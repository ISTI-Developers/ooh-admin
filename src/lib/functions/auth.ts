import { authAPI } from "../axios"
import { tokenManager } from "../sessions"
import type { User } from "../types/user"
import { getMe } from "./users"

const main = import.meta.env.VITE_MAIN

export async function logout() {
  try {
    const refreshToken = await tokenManager.getRefreshToken()

    if (refreshToken) {
      const response = await authAPI.post<User>("user/logout", {
        refreshToken,
      })
      if (response.status === 200) {
        return window.location.replace(`${main}/v2/`)
      }
    }
  } catch (error) {
    console.error("Logout request failed:", error)
  } finally {
    await tokenManager.clear()

    window.dispatchEvent(new Event("auth:session-expired"))
  }
}

let restorePromise: Promise<User | null> | null = null

export async function restoreSession(): Promise<User | null> {
  if (restorePromise) {
    return restorePromise
  }

  restorePromise = (async () => {
    try {
      const refreshToken = await tokenManager.getRefreshToken()

      if (!refreshToken) {
        return null
      }

      // Obtain a fresh access token.
      const response = await authAPI.post("user/refresh", {
        refreshToken,
      })

      tokenManager.setAccessToken(response.data.accessToken)

      await tokenManager.setRefreshToken(response.data.refreshToken)

      // Validate the authenticated user.
      const userResponse = await getMe()

      return userResponse
    } catch (e) {
      console.log(e)
      await tokenManager.clear()
      return null
    }
  })()

  try {
    return await restorePromise
  } finally {
    restorePromise = null
  }
}
