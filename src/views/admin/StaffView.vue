<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { api } from '../../api/client'
import type { StaffMember } from '../../types'

const staff = ref<StaffMember[]>([])
onMounted(async () => {
  staff.value = await api.staff()
})
</script>

<template>
  <section class="page-stack">
    <div class="page-header">
      <div>
        <h2>员工权限</h2>
        <p>展示多角色成员、技能标签和启用状态。</p>
      </div>
    </div>
    <section class="panel">
      <el-table :data="staff">
        <el-table-column prop="name" label="姓名" />
        <el-table-column prop="role" label="角色" />
        <el-table-column prop="phone" label="手机号" />
        <el-table-column label="技能">
          <template #default="{ row }">
            <el-tag v-for="skill in row.skills" :key="skill" class="tag-gap">{{ skill }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="status" label="状态">
          <template #default="{ row }">
            <el-switch :model-value="row.status === 'active'" />
          </template>
        </el-table-column>
      </el-table>
    </section>
  </section>
</template>
