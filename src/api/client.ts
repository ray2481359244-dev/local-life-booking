import axios from 'axios'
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

request.interceptors.request.use((config) => {
  const token = localStorage.getItem('llb_token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

export const api = {
  async login(username: string, password: string) {
    const { data } = await request.post<{ token: string; user: UserProfile }>('/auth/login', {
      username,
      password,
    })
    return data
  },
  async stats() {
    const { data } = await request.get<DashboardStats>('/stats')
    return data
  },
  async services() {
    const { data } = await request.get<ServiceItem[]>('/services')
    return data
  },
  async saveService(payload: Partial<ServiceItem>) {
    const { data } = payload.id
      ? await request.put<ServiceItem>(`/services/${payload.id}`, payload)
      : await request.post<ServiceItem>('/services', payload)
    return data
  },
  async bookings() {
    const { data } = await request.get<Booking[]>('/bookings')
    return data
  },
  async createBooking(payload: Partial<Booking>) {
    const { data } = await request.post<Booking>('/bookings', payload)
    return data
  },
  async updateBookingStatus(id: number, status: BookingStatus) {
    const { data } = await request.patch<Booking>(`/bookings/${id}/status`, { status })
    return data
  },
  async customers() {
    const { data } = await request.get<Customer[]>('/customers')
    return data
  },
  async staff() {
    const { data } = await request.get<StaffMember[]>('/staff')
    return data
  },
  async settings() {
    const { data } = await request.get<BusinessSettings>('/settings')
    return data
  },
  async updateSettings(payload: BusinessSettings) {
    const { data } = await request.put<BusinessSettings>('/settings', payload)
    return data
  },
}
