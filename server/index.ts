import 'dotenv/config'
import { pathToFileURL } from 'node:url'
import express from 'express'
import cors from 'cors'
import jwt from 'jsonwebtoken'
import { z } from 'zod'
import {
  bookings,
  customers,
  getStats,
  nextId,
  services,
  settings,
  staff,
  updateBooking,
  updateService,
  users,
} from './store'
import type { Booking, ServiceItem } from '../src/types'

export const app = express()
const port = Number(process.env.API_PORT || 4000)
const jwtSecret = process.env.JWT_SECRET || 'local-life-booking-secret'

app.use(cors())
app.use(express.json())

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, service: 'local-life-booking-api' })
})

app.post('/api/auth/login', (req, res) => {
  const body = z.object({ username: z.string(), password: z.string() }).safeParse(req.body)
  if (!body.success) return res.status(400).json({ message: 'invalid payload' })

  const user = users.find(
    (item) => item.username === body.data.username && item.password === body.data.password,
  )
  if (!user) return res.status(401).json({ message: 'invalid credentials' })

  const { password, username, ...profile } = user
  const token = jwt.sign({ id: user.id, role: user.role }, jwtSecret, { expiresIn: '7d' })
  res.json({ token, user: profile })
})

app.get('/api/stats', (_req, res) => res.json(getStats()))

app.get('/api/services', (_req, res) => res.json(services))

app.post('/api/services', (req, res) => {
  const payload = req.body as Partial<ServiceItem>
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
  res.status(201).json(service)
})

app.put('/api/services/:id', (req, res) => {
  const service = updateService(Number(req.params.id), req.body)
  if (!service) return res.status(404).json({ message: 'service not found' })
  res.json(service)
})

app.get('/api/bookings', (_req, res) => res.json(bookings))

app.post('/api/bookings', (req, res) => {
  const service = services.find((item) => item.id === Number(req.body.serviceId))
  if (!service) return res.status(404).json({ message: 'service not found' })

  const booking: Booking = {
    id: nextId(bookings),
    customerName: req.body.customerName || '新客户',
    phone: req.body.phone || '',
    serviceId: service.id,
    serviceName: service.name,
    staffName: req.body.staffName || '待分配',
    date: req.body.date,
    time: req.body.time,
    status: 'pending',
    amount: service.price,
    note: req.body.note || '',
  }
  bookings.unshift(booking)
  res.status(201).json(booking)
})

app.patch('/api/bookings/:id/status', (req, res) => {
  const body = z.object({ status: z.enum(['pending', 'confirmed', 'served', 'cancelled']) }).safeParse(req.body)
  if (!body.success) return res.status(400).json({ message: 'invalid status' })

  const booking = updateBooking(Number(req.params.id), body.data.status)
  if (!booking) return res.status(404).json({ message: 'booking not found' })
  res.json(booking)
})

app.get('/api/customers', (_req, res) => res.json(customers))
app.get('/api/staff', (_req, res) => res.json(staff))
app.get('/api/settings', (_req, res) => res.json(settings))

app.put('/api/settings', (req, res) => {
  Object.assign(settings, req.body)
  res.json(settings)
})

export function startServer() {
  return app.listen(port, () => {
    console.log(`API server running at http://localhost:${port}`)
  })
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  startServer()
}
