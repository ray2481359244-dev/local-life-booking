import axios from 'axios'
import { mockApi } from './mock'
import type {
  Booking,
  BookingStatus,
  BusinessSettings,
  Customer,
  DashboardStats,
  ServiceItem,
  StaffMember,
  UserProfile,
} from '../types'

const request = axios.create({
  baseURL: import.meta.env.VITE_API_BASE || '/api',
  timeout: 10000,
})

const useMockApi = import.meta.env.VITE_USE_MOCK === 'true'

request.interceptors.request.use((config) => {
  const token = localStorage.getItem('llb_token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

export const api = {
  async login(username: string, password: string) {
    if (useMockApi) return mockApi.login(username, password)
    const { data } = await request.post<{ token: string; user: UserProfile }>('/auth/login', {
      username,
      password,
    })
    return data
  },
  async stats() {
    if (useMockApi) return mockApi.stats()
    const { data } = await request.get<DashboardStats>('/stats')
    return data
  },
  async services() {
    if (useMockApi) return mockApi.services()
    const { data } = await request.get<ServiceItem[]>('/services')
    return data
  },
  async saveService(payload: Partial<ServiceItem>) {
    if (useMockApi) return mockApi.saveService(payload)
    const { data } = payload.id
      ? await request.put<ServiceItem>(`/services/${payload.id}`, payload)
      : await request.post<ServiceItem>('/services', payload)
    return data
  },
  async bookings() {
    if (useMockApi) return mockApi.bookings()
    const { data } = await request.get<Booking[]>('/bookings')
    return data
  },
  async createBooking(payload: Partial<Booking>) {
    if (useMockApi) return mockApi.createBooking(payload)
    const { data } = await request.post<Booking>('/bookings', payload)
    return data
  },
  async updateBookingStatus(id: number, status: BookingStatus) {
    if (useMockApi) return mockApi.updateBookingStatus(id, status)
    const { data } = await request.patch<Booking>(`/bookings/${id}/status`, { status })
    return data
  },
  async customers() {
    if (useMockApi) return mockApi.customers()
    const { data } = await request.get<Customer[]>('/customers')
    return data
  },
  async staff() {
    if (useMockApi) return mockApi.staff()
    const { data } = await request.get<StaffMember[]>('/staff')
    return data
  },
  async settings() {
    if (useMockApi) return mockApi.settings()
    const { data } = await request.get<BusinessSettings>('/settings')
    return data
  },
  async updateSettings(payload: BusinessSettings) {
    if (useMockApi) return mockApi.updateSettings(payload)
    const { data } = await request.put<BusinessSettings>('/settings', payload)
    return data
  },
}
