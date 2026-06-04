<script setup lang="ts">
import { onMounted, reactive } from 'vue'
import { ElMessage } from 'element-plus'
import { api } from '../../api/client'
import type { BusinessSettings } from '../../types'

const form = reactive<BusinessSettings>({
  shopName: '',
  phone: '',
  address: '',
  openTime: '',
  closeTime: '',
  maxAdvanceDays: 14,
})

onMounted(async () => Object.assign(form, await api.settings()))

async function save() {
  await api.updateSettings(form)
  ElMessage.success('门店设置已保存')
}
</script>

<template>
  <section class="page-stack">
    <div class="page-header">
      <div>
        <h2>门店设置</h2>
        <p>配置营业信息和预约规则。</p>
      </div>
    </div>
    <section class="panel form-panel">
      <el-form label-position="top">
        <el-form-item label="门店名称"><el-input v-model="form.shopName" /></el-form-item>
        <el-form-item label="联系电话"><el-input v-model="form.phone" /></el-form-item>
        <el-form-item label="门店地址"><el-input v-model="form.address" /></el-form-item>
        <div class="two-cols">
          <el-form-item label="开门时间"><el-input v-model="form.openTime" /></el-form-item>
          <el-form-item label="打烊时间"><el-input v-model="form.closeTime" /></el-form-item>
        </div>
        <el-form-item label="可提前预约天数">
          <el-input-number v-model="form.maxAdvanceDays" :min="1" :max="60" />
        </el-form-item>
        <el-button type="primary" @click="save">保存设置</el-button>
      </el-form>
    </section>
  </section>
</template>
