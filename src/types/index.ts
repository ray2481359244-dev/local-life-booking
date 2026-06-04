export type Role = 'owner' | 'manager' | 'staff'

export type BookingStatus = 'pending' | 'confirmed' | 'served' | 'cancelled'

export interface UserProfile {
  id: number
  name: string
  role: Role
  avatar: string
}

export interface ServiceItem {
  id: number
  name: string
  category: string
  duration: number
  price: number
  status: 'active' | 'inactive'
  description: string
  image: string
}

export interface Customer {
  id: number
  name: string
  phone: string
  level: 'new' | 'regular' | 'vip'
  visits: number
  lastVisit: string
}

export interface StaffMember {
  id: number
  name: string
  role: Role
  phone: string
  skills: string[]
  status: 'active' | 'inactive'
}

export interface Booking {
  id: number
  customerName: string
  phone: string
  serviceId: number
  serviceName: string
  staffName: string
  date: string
  time: string
  status: BookingStatus
  amount: number
  note: string
}

export interface DashboardStats {
  todayBookings: number
  todayRevenue: number
  pendingBookings: number
  newCustomers: number
  trend: Array<{ date: string; bookings: number; revenue: number }>
  statusDistribution: Array<{ status: BookingStatus; count: number }>
  hotServices: Array<{ name: string; count: number }>
}

export interface BusinessSettings {
  shopName: string
  phone: string
  address: string
  openTime: string
  closeTime: string
  maxAdvanceDays: number
}
