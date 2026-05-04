import { create } from 'zustand'
import { devtools, persist } from 'zustand/middleware'
import { api, authAPI } from './api'

interface AdminUser {
  id: number
  username: string
  email: string
  is_superuser: boolean
}

interface AdminAuth {
  isAuthenticated: boolean
  user: AdminUser | null
  token: string | null
  refreshToken: string | null
  login: (credentials: { username: string; password: string }) => Promise<void>
  logout: () => void
}

export const useAuthStore = create<AdminAuth>()(
  devtools(
    persist(
      (set) => ({
        isAuthenticated: false,
        user: null,
        token: null,
        refreshToken: null,

        login: async (credentials: { username: string; password: string }) => {
          // Calls POST /api/v1/admin/login/ (real Django admin check)
          const response = await authAPI.login(credentials)

          const { access_token, refresh_token, user } = response

          // Persist token in store (picked up by the axios interceptor)
          set({
            isAuthenticated: true,
            user,
            token: access_token,
            refreshToken: refresh_token,
          })

          // Also set as default Authorization header for this session
          api.defaults.headers.common['Authorization'] = `Bearer ${access_token}`
        },

        logout: () => {
          set({
            isAuthenticated: false,
            user: null,
            token: null,
            refreshToken: null,
          })
          delete api.defaults.headers.common['Authorization']
        },
      }),
      {
        name: 'admin-auth', // localStorage key — interceptor reads this too
      }
    )
  )
)
