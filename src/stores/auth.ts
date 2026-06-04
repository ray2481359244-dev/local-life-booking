import { defineStore } from 'pinia'
import { api } from '../api/client'
import type { UserProfile } from '../types'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    token: localStorage.getItem('llb_token') || '',
    user: JSON.parse(localStorage.getItem('llb_user') || 'null') as UserProfile | null,
  }),
  getters: {
    isLoggedIn: (state) => Boolean(state.token && state.user),
  },
  actions: {
    async login(username: string, password: string) {
      const data = await api.login(username, password)
      this.token = data.token
      this.user = data.user
      localStorage.setItem('llb_token', data.token)
      localStorage.setItem('llb_user', JSON.stringify(data.user))
    },
    logout() {
      this.token = ''
      this.user = null
      localStorage.removeItem('llb_token')
      localStorage.removeItem('llb_user')
    },
  },
})
