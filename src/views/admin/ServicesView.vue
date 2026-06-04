<script setup lang="ts">
import { onMounted, reactive, ref } from 'vue'
import { ElMessage } from 'element-plus'
import { api } from '../../api/client'
import type { ServiceItem } from '../../types'

const services = ref<ServiceItem[]>([])
const dialogVisible = ref(false)
const form = reactive<Partial<ServiceItem>>({})

async function load() {
  services.value = await api.services()
}

function openEditor(row?: ServiceItem) {
  Object.assign(form, row || {
    id: undefined,
    name: '',
    category: '美容护理',
    duration: 60,
    price: 199,
    status: 'active',
    description: '',
    image: '',
  })
  dialogVisible.value = true
}

async function save() {
  await api.saveService(form)
  ElMessage.success('服务已保存')
  dialogVisible.value = false
  await load()
}

onMounted(load)
</script>

<template>
  <section class="page-stack">
    <div class="page-header">
      <div>
        <h2>服务项目</h2>
        <p>管理门店可预约的项目、价格、时长和上架状态。</p>
      </div>
      <el-button type="primary" @click="openEditor()">新增服务</el-button>
    </div>

    <section class="panel">
      <el-table :data="services">
        <el-table-column prop="name" label="服务名称" min-width="160" />
        <el-table-column prop="category" label="分类" width="120" />
        <el-table-column prop="duration" label="时长/分钟" width="110" />
        <el-table-column prop="price" label="价格" width="110">
          <template #default="{ row }">￥{{ row.price }}</template>
        </el-table-column>
        <el-table-column prop="status" label="状态" width="100">
          <template #default="{ row }">
            <el-tag :type="row.status === 'active' ? 'success' : 'info'">
              {{ row.status === 'active' ? '上架' : '下架' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="120">
          <template #default="{ row }">
            <el-button text type="primary" @click="openEditor(row)">编辑</el-button>
          </template>
        </el-table-column>
      </el-table>
    </section>

    <el-dialog v-model="dialogVisible" title="服务项目" width="520px">
      <el-form label-position="top">
        <el-form-item label="名称"><el-input v-model="form.name" /></el-form-item>
        <el-form-item label="分类"><el-input v-model="form.category" /></el-form-item>
        <el-form-item label="时长"><el-input-number v-model="form.duration" :min="15" :step="15" /></el-form-item>
        <el-form-item label="价格"><el-input-number v-model="form.price" :min="0" /></el-form-item>
        <el-form-item label="状态">
          <el-segmented v-model="form.status" :options="[{ label: '上架', value: 'active' }, { label: '下架', value: 'inactive' }]" />
        </el-form-item>
        <el-form-item label="描述"><el-input v-model="form.description" type="textarea" /></el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="save">保存</el-button>
      </template>
    </el-dialog>
  </section>
</template>
