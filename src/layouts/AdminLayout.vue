<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'
import {
  Calendar,
  DataLine,
  House,
  Setting,
  User,
  UserFilled,
  Tickets,
} from '@element-plus/icons-vue'

const route = useRoute()
const router = useRouter()
const auth = useAuthStore()

const activePath = computed(() => route.path)
const menus = [
  { path: '/admin/dashboard', label: '经营看板', icon: DataLine },
  { path: '/admin/bookings', label: '预约订单', icon: Calendar },
  { path: '/admin/services', label: '服务项目', icon: Tickets },
  { path: '/admin/customers', label: '客户管理', icon: User },
  { path: '/admin/staff', label: '员工权限', icon: UserFilled },
  { path: '/admin/settings', label: '门店设置', icon: Setting },
]

function logout() {
  auth.logout()
  router.push('/login')
}
</script>

<template>
  <el-container class="shell">
    <el-aside class="sidebar" width="236px">
      <div class="brand">
        <el-icon><House /></el-icon>
        <span>邻约商家台</span>
      </div>
      <el-menu :default-active="activePath" router class="menu">
        <el-menu-item v-for="item in menus" :key="item.path" :index="item.path">
          <el-icon><component :is="item.icon" /></el-icon>
          <span>{{ item.label }}</span>
        </el-menu-item>
      </el-menu>
    </el-aside>

    <el-container>
      <el-header class="topbar">
        <div>
          <strong>本地生活服务预约与商家管理系统</strong>
          <span class="muted">可定制商家预约 SaaS MVP</span>
        </div>
        <div class="profile">
          <el-avatar :src="auth.user?.avatar" />
          <span>{{ auth.user?.name }}</span>
          <el-tag size="small">{{ auth.user?.role }}</el-tag>
          <el-button text @click="logout">退出</el-button>
        </div>
      </el-header>
      <el-main class="content">
        <router-view />
      </el-main>
    </el-container>
  </el-container>
</template>
