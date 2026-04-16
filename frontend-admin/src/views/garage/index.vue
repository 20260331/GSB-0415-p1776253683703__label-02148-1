<template>
  <div class="garage-page">
    <div class="page-card">
      <div class="search-bar">
        <el-input
          v-model="search_form.keyword"
          placeholder="搜索车型/品牌/大师"
          clearable
          style="width: 240px"
          :prefix-icon="Search"
          @keyup.enter="handle_search"
        />
        <el-select v-model="search_form.brand" placeholder="品牌" clearable style="width: 140px">
          <el-option v-for="b in brands" :key="b" :label="b" :value="b" />
        </el-select>
        <el-select v-model="search_form.status" placeholder="状态" clearable style="width: 140px">
          <el-option v-for="s in statuses" :key="s" :label="s" :value="s" />
        </el-select>
        <el-button type="primary" :icon="Search" @click="handle_search">搜索</el-button>
        <el-button :icon="Refresh" @click="reset_search">重置</el-button>
      </div>
    </div>

    <div class="page-card">
      <div class="table-toolbar">
        <h3>车辆列表</h3>
        <el-button type="primary" :icon="Plus" @click="open_dialog()">新增车辆</el-button>
      </div>

      <el-table
        :data="table_data"
        v-loading="loading"
        stripe
        border
        style="width: 100%"
        max-height="400"
        row-key="id"
      >
        <el-table-column type="index" label="序号" width="70" align="center" />
        <el-table-column label="车辆图片" width="120" align="center">
          <template #default="{ row }">
            <el-image
              v-if="row.image"
              :src="row.image"
              :preview-src-list="[row.image]"
              :z-index="9999"
              preview-teleported
              hide-on-click-modal
              fit="cover"
              class="table-car-image"
            >
              <template #error>
                <div class="image-placeholder">
                  <el-icon><Picture /></el-icon>
                </div>
              </template>
            </el-image>
            <div v-else class="image-placeholder">
              <el-icon :size="18"><Picture /></el-icon>
              <span class="empty-text">暂无图片</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column prop="brand" label="品牌" width="80" align="center"/>
        <el-table-column prop="model" label="车型" min-width="160" align="center" show-overflow-tooltip />
        <el-table-column prop="year" label="年份" width="80" align="center" />
        <el-table-column prop="color" label="颜色" width="100" align="center" />
        <el-table-column prop="price" label="价格(万)" width="100" align="center">
          <template #default="{ row }">
            <span class="price-text">¥{{ row.price }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="mileage" label="里程(km)" width="110" align="center">
          <template #default="{ row }">
            {{ row.mileage?.toLocaleString() }}
          </template>
        </el-table-column>
        <el-table-column prop="status" label="状态" width="80" align="center">
          <template #default="{ row }">
            <el-tag :type="status_tag_type(row.status)" size="small" effect="light">
              {{ row.status }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="master" label="负责大师" align="center" width="100" />
        <el-table-column prop="create_time" label="入库时间" align="center" width="120" />
        <el-table-column label="操作" width="120" fixed="right" align="center">
          <template #default="{ row }">
            <el-button type="text" @click="open_dialog(row)">编辑</el-button>
            <el-button type="text" @click="handle_delete(row)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>

      <div class="pagination-wrap">
        <el-pagination
          v-model:current-page="pagination.page"
          v-model:page-size="pagination.page_size"
          :total="pagination.total"
          :page-sizes="[10, 20, 50]"
          layout="total, sizes, prev, pager, next, jumper"
          background
          @size-change="fetch_data"
          @current-change="fetch_data"
        />
      </div>
    </div>

    <el-dialog
      v-model="dialog_visible"
      :title="is_edit ? '编辑车辆' : '新增车辆'"
      width="650px"
      top="5vh"
      destroy-on-close
    >
      <el-form ref="form_ref" :model="form" :rules="form_rules" label-width="90px">
        <el-form-item label="选择车型" prop="vehicle_param_id">
          <el-select
            v-model="form.vehicle_param_id"
            placeholder="选择已有车型（自动带出参数）"
            style="width: 100%"
            filterable
            @change="handle_vehicle_select"
          >
            <el-option
              v-for="opt in vehicle_options"
              :key="opt.value"
              :label="opt.label"
              :value="opt.value"
            >
              <div style="display: flex; align-items: center; gap: 8px">
                <img :src="opt.image" style="width: 40px; height: 25px; object-fit: cover; border-radius: 2px" />
                <span>{{ opt.label }}</span>
                <span style="color: #999; font-size: 12px">{{ opt.price }}</span>
              </div>
            </el-option>
          </el-select>
          <div style="margin-top: 8px">
            <el-button type="text" size="small" :icon="Plus" @click="go_to_add_vehicle">
              没有找到？点击新增车型
            </el-button>
          </div>
        </el-form-item>

        <el-form-item label="车辆封面" prop="image">
          <div class="cover-upload-area">
            <div v-if="form.image" class="cover-preview">
              <el-image :src="form.image" fit="cover" style="width: 100%; height: 100%; border-radius: 6px" />
              <div class="cover-mask">
                <el-button type="primary" size="small" circle :icon="EditPen" @click="trigger_image_input" />
                <el-button type="danger" size="small" circle :icon="Delete" @click="form.image = ''" />
              </div>
            </div>
            <div v-else class="cover-placeholder" @click="trigger_image_input">
              <el-icon :size="32"><Plus /></el-icon>
              <span>上传封面图</span>
            </div>
            <input ref="garage_image_input" type="file" accept="image/*" style="display: none" @change="handle_image_select" />
            <div class="cover-tip">
              <span>支持 jpg/png 格式，建议尺寸 640×400</span>
              <el-input v-model="form.image" placeholder="或直接输入图片URL" size="small" style="margin-top: 8px" clearable />
            </div>
          </div>
        </el-form-item>

        <el-row :gutter="16">
          <el-col :span="12">
            <el-form-item label="品牌" prop="brand">
              <el-select v-model="form.brand" placeholder="选择品牌" style="width: 100%" @change="handle_brand_change">
                <el-option v-for="b in brands" :key="b" :label="b" :value="b" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="车型" prop="model">
              <el-input v-model="form.model" placeholder="输入车型名称" />
            </el-form-item>
          </el-col>
        </el-row>

        <el-row :gutter="16">
          <el-col :span="12">
            <el-form-item label="年份" prop="year">
              <el-input-number v-model="form.year" :min="2000" :max="2030" style="width: 100%" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="颜色" prop="color">
              <el-select v-model="form.color" placeholder="选择颜色" style="width: 100%">
                <el-option v-for="c in colors" :key="c" :label="c" :value="c" />
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>

        <el-row :gutter="16">
          <el-col :span="12">
            <el-form-item label="价格(万)" prop="price">
              <el-input-number v-model="form.price" :min="0" :precision="2" style="width: 100%" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="里程(km)" prop="mileage">
              <el-input-number v-model="form.mileage" :min="0" style="width: 100%" />
            </el-form-item>
          </el-col>
        </el-row>

        <el-row :gutter="16">
          <el-col :span="12">
            <el-form-item label="状态" prop="status">
              <el-select v-model="form.status" placeholder="选择状态" style="width: 100%">
                <el-option v-for="s in statuses" :key="s" :label="s" :value="s" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="负责大师" prop="master">
              <el-input v-model="form.master" placeholder="输入大师名称" />
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <template #footer>
        <el-button @click="dialog_visible = false">取消</el-button>
        <el-button type="primary" :loading="submit_loading" @click="handle_submit">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted, watch } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import { Search, Refresh, Plus, Picture, EditPen, Delete } from '@element-plus/icons-vue'
import {
  get_car_list,
  delete_car,
  save_car,
  brands,
  statuses,
  colors
} from '@/api/garage'
import {
  get_vehicle_options,
  get_vehicle_param_detail,
  param_brands
} from '@/api/vehicle'

const router = useRouter()
const loading = ref(false)
const submit_loading = ref(false)
const dialog_visible = ref(false)
const form_ref = ref(null)
const garage_image_input = ref(null)
const is_edit = ref(false)
const vehicle_options = ref([])

const search_form = reactive({
  keyword: '',
  brand: '',
  status: '',
})

const pagination = reactive({
  page: 1,
  page_size: 10,
  total: 0,
})

const table_data = ref([])

const default_form = () => ({
  id: null,
  vehicle_param_id: null,
  brand: '',
  model: '',
  color: '',
  year: 2024,
  price: 0,
  mileage: 0,
  status: '在库',
  image: '',
  master: '',
})

const form = reactive(default_form())

const form_rules = {
  brand: [{ required: true, message: '请选择品牌', trigger: 'change' }],
  model: [{ required: true, message: '请输入车型', trigger: 'blur' }],
  status: [{ required: true, message: '请选择状态', trigger: 'change' }],
}

function status_tag_type(status) {
  const typeMap = {
    '在库': 'success',
    '已售': 'info',
    '维修中': 'warning',
    '预订中': 'primary',
  }
  return typeMap[status] || 'info'
}

async function load_vehicle_options() {
  const brand = form.brand
  vehicle_options.value = await get_vehicle_options({ brand })
}

async function handle_vehicle_select(vehicle_param_id) {
  if (!vehicle_param_id) return
  const detail = await get_vehicle_param_detail(vehicle_param_id)
  if (detail) {
    form.brand = detail.brand
    form.model = detail.model
    form.image = detail.image
    if (detail.price) {
      const priceNum = parseFloat(detail.price)
      if (!isNaN(priceNum)) {
        form.price = priceNum
      }
    }
  }
}

function handle_brand_change() {
  load_vehicle_options()
}

function go_to_add_vehicle() {
  dialog_visible.value = false
  router.push('/vehicle-params')
}

function trigger_image_input() {
  garage_image_input.value?.click()
}

function handle_image_select(e) {
  const file = e.target.files?.[0]
  if (!file) return
  if (!file.type.startsWith('image/')) {
    ElMessage.warning('请选择图片文件')
    return
  }
  if (file.size > 5 * 1024 * 1024) {
    ElMessage.warning('图片大小不能超过 5MB')
    return
  }
  const reader = new FileReader()
  reader.onload = (ev) => {
    form.image = ev.target.result
    ElMessage.success('图片已选择')
  }
  reader.readAsDataURL(file)
  e.target.value = ''
}

async function fetch_data() {
  loading.value = true
  try {
    const res = await get_car_list({
      page: pagination.page,
      page_size: pagination.page_size,
      keyword: search_form.keyword,
      status: search_form.status,
      brand: search_form.brand,
    })
    table_data.value = res.list
    pagination.total = res.total
  } finally {
    loading.value = false
  }
}

function handle_search() {
  pagination.page = 1
  fetch_data()
}

function reset_search() {
  search_form.keyword = ''
  search_form.brand = ''
  search_form.status = ''
  pagination.page = 1
  fetch_data()
}

function open_dialog(row) {
  is_edit.value = !!row
  if (row) {
    Object.assign(form, JSON.parse(JSON.stringify(row)))
  } else {
    Object.assign(form, default_form())
  }
  load_vehicle_options()
  dialog_visible.value = true
}

async function handle_submit() {
  const valid = await form_ref.value.validate().catch(() => false)
  if (!valid) return

  submit_loading.value = true
  try {
    await save_car({ ...form })
    ElMessage.success(is_edit.value ? '修改成功' : '新增成功')
    dialog_visible.value = false
    fetch_data()
  } catch (err) {
    ElMessage.error('操作失败')
  } finally {
    submit_loading.value = false
  }
}

function handle_delete(row) {
  ElMessageBox.confirm(`确定删除 ${row.brand} ${row.model} 吗？`, '删除确认', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
  }).then(async () => {
    await delete_car(row.id)
    ElMessage.success('删除成功')
    fetch_data()
  }).catch(() => {})
}

onMounted(() => {
  fetch_data()
})
</script>

<style lang="scss" scoped>
@import '@/styles/variables.scss';

.garage-page {
  .page-card {
    background: $bg-card;
    border-radius: $radius-md;
    box-shadow: $shadow-sm;
    padding: $spacing-sm;
    margin-bottom: $spacing-md;
  }

  .search-bar {
    display: flex;
    gap: $spacing-md;
    align-items: center;
    margin-bottom: 0;
  }

  .table-toolbar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: $spacing-md;

    h3 {
      font-size: 16px;
      font-weight: 600;
      color: $text-primary;
      margin: 0;
    }
  }

  .table-car-image {
    width: 80px;
    height: 50px;
    display: block;
    margin: 0 auto;
    cursor: pointer;
  }

  .image-placeholder {
    width: 80px;
    height: 50px;
    background: #f5f7fa;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    margin: 0 auto;
    border-radius: 4px;
    color: #999;

    .empty-text {
      font-size: 10px;
      margin-top: 2px;
    }
  }

  .price-text {
    color: $--color-danger;
    font-weight: 600;
  }

  .pagination-wrap {
    margin-top: $spacing-md;
    display: flex;
    justify-content: flex-end;
  }

  .cover-upload-area {
    display: flex;
    gap: $spacing-md;
    align-items: flex-start;

    .cover-preview {
      width: 200px;
      height: 125px;
      border-radius: $radius-md;
      overflow: hidden;
      position: relative;
      flex-shrink: 0;
      border: 1px solid #dcdfe6;

      .cover-mask {
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: rgba(0, 0, 0, 0.5);
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 12px;
        opacity: 0;
        transition: opacity 0.3s;
      }

      &:hover .cover-mask {
        opacity: 1;
      }
    }

    .cover-placeholder {
      width: 200px;
      height: 125px;
      border: 2px dashed #dcdfe6;
      border-radius: $radius-md;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      transition: all 0.3s;
      flex-shrink: 0;
      color: #999;
      gap: 8px;

      &:hover {
        border-color: $--color-primary;
        color: $--color-primary;
      }
    }

    .cover-tip {
      font-size: 12px;
      color: #999;
      flex: 1;
    }
  }
}
</style>
