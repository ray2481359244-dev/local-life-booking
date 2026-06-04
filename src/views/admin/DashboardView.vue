<script setup lang="ts">
import * as echarts from 'echarts'
import { onMounted, ref } from 'vue'
import { api } from '../../api/client'
import type { DashboardStats } from '../../types'

const stats = ref<DashboardStats | null>(null)
const trendRef = ref<HTMLDivElement>()
const pieRef = ref<HTMLDivElement>()

onMounted(async () => {
  stats.value = await api.stats()
  if (!stats.value || !trendRef.value || !pieRef.value) return

  echarts.init(trendRef.value).setOption({
    tooltip: { trigger: 'axis' },
    grid: { left: 36, right: 20, top: 24, bottom: 28 },
    xAxis: { type: 'category', data: stats.value.trend.map((item) => item.date) },
    yAxis: { type: 'value' },
    series: [
      {
        name: '预约',
        type: 'line',
        smooth: true,
        data: stats.value.trend.map((item) => item.bookings),
        areaStyle: {},
      },
    ],
  })

  echarts.init(pieRef.value).setOption({
    tooltip: { trigger: 'item' },
    series: [
      {
        type: 'pie',
        radius: ['48%', '72%'],
        data: stats.value.statusDistribution.map((item) => ({
          name: item.status,
          value: item.count,
        })),
      },
    ],
  })
})
</script>

<template>
  <section v-if="stats" class="page-stack">
    <div class="metric-grid">
      <div class="metric-card">
        <span>今日预约</span>
        <strong>{{ stats.todayBookings }}</strong>
      </div>
      <div class="metric-card">
        <span>今日营收</span>
        <strong>￥{{ stats.todayRevenue }}</strong>
      </div>
      <div class="metric-card">
        <span>待确认</span>
        <strong>{{ stats.pendingBookings }}</strong>
      </div>
      <div class="metric-card">
        <span>新增客户</span>
        <strong>{{ stats.newCustomers }}</strong>
      </div>
    </div>
    <div class="analytics-grid">
      <section class="panel">
        <div class="panel-title">近七日预约趋势</div>
        <div ref="trendRef" class="chart"></div>
      </section>
      <section class="panel">
        <div class="panel-title">订单状态分布</div>
        <div ref="pieRef" class="chart"></div>
      </section>
    </div>
    <section class="panel">
      <div class="panel-title">热门服务</div>
      <el-table :data="stats.hotServices">
        <el-table-column prop="name" label="服务项目" />
        <el-table-column prop="count" label="预约次数" width="140" />
      </el-table>
    </section>
  </section>
</template>
