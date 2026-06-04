<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { ElMessage } from 'element-plus'
import { api } from '../../api/client'
import type { Booking, BookingStatus } from '../../types'

const bookings = ref<Booking[]>([])
const keyword = ref('')
const status = ref<'all' | BookingStatus>('all')

const filteredBookings = computed(() =>
  bookings.value.filter((item) => {
    const hitKeyword = `${item.customerName}${item.phone}${item.serviceName}`.includes(keyword.value)
    const hitStatus = status.value === 'all' || item.status === status.value
    return hitKeyword && hitStatus
  }),
)

async function load() {
  bookings.value = await api.bookings()
}

async function updateStatus(row: Booking, nextStatus: BookingStatus) {
  await api.updateBookingStatus(row.id, nextStatus)
  ElMessage.success('订单状态已更新')
  await load()
}

function tagType(statusValue: BookingStatus) {
  return {
    pending: 'warning',
    confirmed: 'primary',
    served: 'success',
    cancelled: 'info',
  }[statusValue]
}

onMounted(load)
</script>

<template>
  <section class="page-stack">
    <div class="page-header">
      <div>
        <h2>预约订单</h2>
        <p>查看客户预约、状态流转和服务人员安排。</p>
      </div>
    </div>

    <section class="toolbar">
      <el-input v-model="keyword" placeholder="搜索客户、手机号、服务" clearable />
      <el-select v-model="status" style="width: 160px">
        <el-option label="全部状态" value="all" />
        <el-option label="待确认" value="pending" />
        <el-option label="已确认" value="confirmed" />
        <el-option label="已服务" value="served" />
        <el-option label="已取消" value="cancelled" />
      </el-select>
    </section>

    <section class="panel">
      <el-table :data="filteredBookings">
        <el-table-column prop="customerName" label="客户" width="110" />
        <el-table-column prop="phone" label="手机号" width="140" />
        <el-table-column prop="serviceName" label="服务" min-width="160" />
        <el-table-column label="预约时间" width="170">
          <template #default="{ row }">{{ row.date }} {{ row.time }}</template>
        </el-table-column>
        <el-table-column prop="staffName" label="服务人员" width="110" />
        <el-table-column prop="amount" label="金额" width="100">
          <template #default="{ row }">￥{{ row.amount }}</template>
        </el-table-column>
        <el-table-column prop="status" label="状态" width="110">
          <template #default="{ row }">
            <el-tag :type="tagType(row.status)">{{ row.status }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="210">
          <template #default="{ row }">
            <el-button text type="primary" @click="updateStatus(row, 'confirmed')">确认</el-button>
            <el-button text type="success" @click="updateStatus(row, 'served')">完成</el-button>
            <el-button text @click="updateStatus(row, 'cancelled')">取消</el-button>
          </template>
        </el-table-column>
      </el-table>
    </section>
  </section>
</template>
