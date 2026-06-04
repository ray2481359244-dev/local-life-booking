import { createRouter, createWebHashHistory, createWebHistory } from 'vue-router'
import { useAuthStore } from '../stores/auth'
import AdminLayout from '../layouts/AdminLayout.vue'
import DashboardView from '../views/admin/DashboardView.vue'
import ServicesView from '../views/admin/ServicesView.vue'
import BookingsView from '../views/admin/BookingsView.vue'
import CustomersView from '../views/admin/CustomersView.vue'
import StaffView from '../views/admin/StaffView.vue'
import SettingsView from '../views/admin/SettingsView.vue'
import LoginView from '../views/auth/LoginView.vue'
import MobilePortalView from '../views/mobile/MobilePortalView.vue'

const router = createRouter({
  history:
    import.meta.env.VITE_USE_MOCK === 'true'
      ? createWebHashHistory(import.meta.env.BASE_URL)
      : createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', redirect: '/admin/dashboard' },
    { path: '/login', component: LoginView },
    { path: '/mobile', component: MobilePortalView },
    {
      path: '/admin',
      component: AdminLayout,
      meta: { requiresAuth: true },
      children: [
        { path: 'dashboard', component: DashboardView },
        { path: 'services', component: ServicesView },
        { path: 'bookings', component: BookingsView },
        { path: 'customers', component: CustomersView },
        { path: 'staff', component: StaffView },
        { path: 'settings', component: SettingsView },
      ],
    },
  ],
})

router.beforeEach((to) => {
  const auth = useAuthStore()
  if (to.meta.requiresAuth && !auth.isLoggedIn) {
    return '/login'
  }
})

export default router
