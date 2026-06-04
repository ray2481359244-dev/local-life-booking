import dayjs from 'dayjs'
import type {
  Booking,
  BookingStatus,
  BusinessSettings,
  Customer,
  ServiceItem,
  StaffMember,
  UserProfile,
} from '../src/types'

export const users: Array<UserProfile & { username: string; password: string }> = [
  {
    id: 1,
    username: 'admin',
    password: '123456',
    name: '林店长',
    role: 'owner',
    avatar: 'https://api.dicebear.com/8.x/initials/svg?seed=LY',
  },
]

export let services: ServiceItem[] = [
  {
    id: 1,
    name: '深层肩颈放松',
    category: '健康护理',
    duration: 60,
    price: 199,
    status: 'active',
    description: '适合久坐办公人群的肩颈舒缓护理。',
    image: '',
  },
  {
    id: 2,
    name: '日常通勤美甲',
    category: '美容护理',
    duration: 90,
    price: 268,
    status: 'active',
    description: '包含基础修形、护理和单色/跳色款式。',
    image: '',
  },
  {
    id: 3,
    name: '证件照精修套餐',
    category: '摄影服务',
    duration: 45,
    price: 158,
    status: 'active',
    description: '拍摄、选片、精修、电子版交付。',
    image: '',
  },
]

export const customers: Customer[] = [
  { id: 1, name: '陈悦', phone: '13800001111', level: 'vip', visits: 9, lastVisit: '2026-06-03' },
  { id: 2, name: '王宁', phone: '13900002222', level: 'regular', visits: 4, lastVisit: '2026-06-02' },
  { id: 3, name: '赵敏', phone: '13700003333', level: 'new', visits: 1, lastVisit: '2026-06-01' },
]

export const staff: StaffMember[] = [
  { id: 1, name: '林店长', role: 'owner', phone: '13600001111', skills: ['运营', '审核'], status: 'active' },
  { id: 2, name: '周技师', role: 'staff', phone: '13600002222', skills: ['肩颈', '按摩'], status: 'active' },
  { id: 3, name: '许美甲', role: 'staff', phone: '13600003333', skills: ['美甲', '护理'], status: 'active' },
]

export let bookings: Booking[] = [
  {
    id: 1,
    customerName: '陈悦',
    phone: '13800001111',
    serviceId: 1,
    serviceName: '深层肩颈放松',
    staffName: '周技师',
    date: '2026-06-04',
    time: '10:00',
    status: 'confirmed',
    amount: 199,
    note: '希望安排靠窗房间',
  },
  {
    id: 2,
    customerName: '王宁',
    phone: '13900002222',
    serviceId: 2,
    serviceName: '日常通勤美甲',
    staffName: '许美甲',
    date: '2026-06-04',
    time: '14:30',
    status: 'pending',
    amount: 268,
    note: '',
  },
  {
    id: 3,
    customerName: '赵敏',
    phone: '13700003333',
    serviceId: 3,
    serviceName: '证件照精修套餐',
    staffName: '林店长',
    date: '2026-06-05',
    time: '11:00',
    status: 'pending',
    amount: 158,
    note: '需要白底',
  },
]

export let settings: BusinessSettings = {
  shopName: '邻约体验店',
  phone: '021-8888-6666',
  address: '上海市徐汇区漕溪北路 88 号',
  openTime: '09:00',
  closeTime: '21:00',
  maxAdvanceDays: 14,
}

export function nextId<T extends { id: number }>(items: T[]) {
  return items.length ? Math.max(...items.map((item) => item.id)) + 1 : 1
}

export function updateService(id: number, payload: Partial<ServiceItem>) {
  services = services.map((item) => (item.id === id ? { ...item, ...payload, id } : item))
  return services.find((item) => item.id === id)
}

export function updateBooking(id: number, status: BookingStatus) {
  bookings = bookings.map((item) => (item.id === id ? { ...item, status } : item))
  return bookings.find((item) => item.id === id)
}

export function getStats() {
  const today = dayjs().format('YYYY-MM-DD')
  const todayBookings = bookings.filter((item) => item.date === today)
  const statusDistribution = ['pending', 'confirmed', 'served', 'cancelled'].map((status) => ({
    status: status as BookingStatus,
    count: bookings.filter((item) => item.status === status).length,
  }))
  const hotServices = services.map((service) => ({
    name: service.name,
    count: bookings.filter((booking) => booking.serviceId === service.id).length,
  }))

  return {
    todayBookings: todayBookings.length,
    todayRevenue: todayBookings.reduce((sum, item) => sum + item.amount, 0),
    pendingBookings: bookings.filter((item) => item.status === 'pending').length,
    newCustomers: customers.filter((item) => item.level === 'new').length,
    trend: Array.from({ length: 7 }).map((_, index) => {
      const date = dayjs().subtract(6 - index, 'day').format('MM-DD')
      return {
        date,
        bookings: [3, 5, 4, 7, 6, 8, todayBookings.length || 5][index],
        revenue: [520, 820, 680, 1180, 960, 1268, 980][index],
      }
    }),
    statusDistribution,
    hotServices,
  }
}
