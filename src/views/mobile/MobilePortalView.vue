<script setup lang="ts">
import { computed, onMounted, reactive, ref } from 'vue'
import { ElMessage } from 'element-plus'
import { api } from '../../api/client'
import type { ServiceItem } from '../../types'

const services = ref<ServiceItem[]>([])
const selectedId = ref<number>()
const form = reactive({
  customerName: '',
  phone: '',
  date: new Date().toISOString().slice(0, 10),
  time: '10:00',
  note: '',
})

const selectedService = computed(() => services.value.find((item) => item.id === selectedId.value))

onMounted(async () => {
  services.value = (await api.services()).filter((item) => item.status === 'active')
  selectedId.value = services.value[0]?.id
})

async function submit() {
  if (!selectedService.value) return
  await api.createBooking({
    ...form,
    serviceId: selectedService.value.id,
  })
  ElMessage.success('预约已提交')
  form.customerName = ''
  form.phone = ''
  form.note = ''
}
</script>

<template>
  <main class="mobile-page">
    <section class="mobile-header">
      <p>邻约体验店</p>
      <h1>预约你的专属服务</h1>
    </section>
    <section class="service-list">
      <button
        v-for="service in services"
        :key="service.id"
        class="service-card"
        :class="{ active: selectedId === service.id }"
        @click="selectedId = service.id"
      >
        <span>{{ service.category }}</span>
        <strong>{{ service.name }}</strong>
        <em>{{ service.duration }} 分钟 · ￥{{ service.price }}</em>
      </button>
    </section>
    <section class="booking-form">
      <el-form label-position="top">
        <el-form-item label="姓名"><el-input v-model="form.customerName" /></el-form-item>
        <el-form-item label="手机号"><el-input v-model="form.phone" /></el-form-item>
        <div class="two-cols">
          <el-form-item label="日期"><el-date-picker v-model="form.date" value-format="YYYY-MM-DD" /></el-form-item>
          <el-form-item label="时间"><el-time-select v-model="form.time" start="09:00" end="20:00" step="00:30" /></el-form-item>
        </div>
        <el-form-item label="备注"><el-input v-model="form.note" type="textarea" /></el-form-item>
        <el-button class="full-button" type="primary" @click="submit">提交预约</el-button>
      </el-form>
    </section>
  </main>
</template>
