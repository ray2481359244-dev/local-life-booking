import dayjs from 'dayjs'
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

const user: UserProfile = {
  id: 1,
  name: '林店长',
  role: 'owner',
  avatar: 'https://api.dicebear.com/8.x/initials/svg?seed=LY',
}

let services: ServiceItem[] = [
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

const customers: Customer[] = [
  { id: 1, name: '陈悦', phone: '13800001111', level: 'vip', visits: 9, lastVisit: '2026-06-03' },
  { id: 2, name: '王宁', phone: '13900002222', level: 'regular', visits: 4, lastVisit: '2026-06-02' },
  { id: 3, name: '赵敏', phone: '13700003333', level: 'new', visits: 1, lastVisit: '2026-06-01' },
]

const staff: StaffMember[] = [
  { id: 1, name: '林店长', role: 'owner', phone: '13600001111', skills: ['运营', '审核'], status: 'active' },
  { id: 2, name: '周技师', role: 'staff', phone: '13600002222', skills: ['肩颈', '按摩'], status: 'active' },
  { id: 3, name: '许美甲', role: 'staff', phone: '13600003333', skills: ['美甲', '护理'], status: 'active' },
]

let bookings: Booking[] = [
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

let settings: BusinessSettings = {
  shopName: '邻约体验店',
  phone: '021-8888-6666',
  address: '上海市徐汇区漕溪北路 88 号',
  openTime: '09:00',
  closeTime: '21:00',
  maxAdvanceDays: 14,
}

function nextId<T extends { id: number }>(items: T[]) {
  return items.length ? Math.max(...items.map((item) => item.id)) + 1 : 1
}

function stats(): DashboardStats {
  const today = dayjs().format('YYYY-MM-DD')
  const todayBookings = bookings.filter((item) => item.date === today)

  return {
    todayBookings: todayBookings.length,
    todayRevenue: todayBookings.reduce((sum, item) => sum + item.amount, 0),
    pendingBookings: bookings.filter((item) => item.status === 'pending').length,
    newCustomers: customers.filter((item) => item.level === 'new').length,
    trend: Array.from({ length: 7 }).map((_, index) => ({
      date: dayjs().subtract(6 - index, 'day').format('MM-DD'),
      bookings: [3, 5, 4, 7, 6, 8, todayBookings.length || 5][index],
      revenue: [520, 820, 680, 1180, 960, 1268, 980][index],
    })),
    statusDistribution: ['pending', 'confirmed', 'served', 'cancelled'].map((status) => ({
      status: status as BookingStatus,
      count: bookings.filter((item) => item.status === status).length,
    })),
    hotServices: services.map((service) => ({
      name: service.name,
      count: bookings.filter((booking) => booking.serviceId === service.id).length,
    })),
  }
}

export const mockApi = {
  async login(username: string, password: string) {
    if (username !== 'admin' || password !== '123456') throw new Error('invalid credentials')
    return { token: 'mock-token', user }
  },
  async stats() {
    return stats()
  },
  async services() {
    return services
  },
  async saveService(payload: Partial<ServiceItem>) {
    if (payload.id) {
      services = services.map((item) => (item.id === payload.id ? { ...item, ...payload } : item))
      return services.find((item) => item.id === payload.id) as ServiceItem
    }

    const service: ServiceItem = {
      id: nextId(services),
      name: payload.name || '新服务项目',
      category: payload.category || '默认分类',
      duration: Number(payload.duration || 60),
      price: Number(payload.price || 0),
      status: payload.status || 'active',
      description: payload.description || '',
      image: payload.image || '',
    }
    services.push(service)
    return service
  },
  async bookings() {
    return bookings
  },
  async createBooking(payload: Partial<Booking>) {
    const service = services.find((item) => item.id === Number(payload.serviceId))
    if (!service) throw new Error('service not found')

    const booking: Booking = {
      id: nextId(bookings),
      customerName: payload.customerName || '新客户',
      phone: payload.phone || '',
      serviceId: service.id,
      serviceName: service.name,
      staffName: '待分配',
      date: payload.date || dayjs().format('YYYY-MM-DD'),
      time: payload.time || '10:00',
      status: 'pending',
      amount: service.price,
      note: payload.note || '',
    }
    bookings.unshift(booking)
    return booking
  },
  async updateBookingStatus(id: number, status: BookingStatus) {
    bookings = bookings.map((item) => (item.id === id ? { ...item, status } : item))
    return bookings.find((item) => item.id === id) as Booking
  },
  async customers() {
    return customers
  },
  async staff() {
    return staff
  },
  async settings() {
    return settings
  },
  async updateSettings(payload: BusinessSettings) {
    settings = { ...payload }
    return settings
  },
}
