<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { api } from '../../api/client'
import type { Customer } from '../../types'

const customers = ref<Customer[]>([])
onMounted(async () => {
  customers.value = await api.customers()
})
</script>

<template>
  <section class="page-stack">
    <div class="page-header">
      <div>
        <h2>客户管理</h2>
        <p>沉淀客户资料，识别高价值和复购客户。</p>
      </div>
    </div>
    <section class="panel">
      <el-table :data="customers">
        <el-table-column prop="name" label="客户" />
        <el-table-column prop="phone" label="手机号" />
        <el-table-column prop="level" label="等级">
          <template #default="{ row }">
            <el-tag :type="row.level === 'vip' ? 'warning' : 'info'">{{ row.level }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="visits" label="到店次数" />
        <el-table-column prop="lastVisit" label="最近到店" />
      </el-table>
    </section>
  </section>
</template>
