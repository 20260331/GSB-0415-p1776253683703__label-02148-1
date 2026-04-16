<template>
  <div class="garage-page">
    <!-- 搜索栏 -->
    <div class="page-card">
      <div class="search-bar">
        <el-input
          v-model="searchForm.keyword"
          placeholder="搜索车型/品牌/大师"
          clearable
          style="width: 240px"
          :prefix-icon="Search"
          @keyup.enter="handleSearch"
        />
        <el-select v-model="searchForm.brand" placeholder="品牌" clearable style="width: 140px">
          <el-option v-for="b in brands" :key="b" :label="b" :value="b" />
        </el-select>
        <el-select v-model="searchForm.status" placeholder="状态" clearable style="width: 140px">
          <el-option v-for="s in statuses" :key="s" :label="s" :value="s" />
        </el-select>
        <el-button type="primary" :icon="Search" @click="handleSearch">搜索</el-button>
        <el-button :icon="Refresh" @click="resetSearch">重置</el-button>
      </div>
    </div>

    <!-- 表格区域 -->
    <div class="page-card">
      <div class="table-toolbar">
        <h3>车辆列表</h3>
        <el-button type="primary" :icon="Plus" @click="openDialog()">新增车辆</el-button>
      </div>

      <el-table
        :data="tableData"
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
            <el-tag :type="statusTagType(row.status)" size="small" effect="light">
              {{ row.status }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="master" label="负责大师" align="center" width="100" />
        <el-table-column prop="createTime" label="入库时间" align="center" width="120" />
        <el-table-column label="操作" width="120" fixed="right" align="center">
          <template #default="{ row }">
            <el-button type="text" @click="openDialog(row)">编辑</el-button>
            <el-button type="text" @click="handleDelete(row)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>

      <div class="pagination-wrap">
        <el-pagination
          v-model:current-page="pagination.page"
          v-model:page-size="pagination.pageSize"
          :total="pagination.total"
          :page-sizes="[10, 20, 50]"
          layout="total, sizes, prev, pager, next, jumper"
          background
          @size-change="fetchData"
          @current-change="fetchData"
        />
      </div>
    </div>

    <!-- 新增/编辑弹窗 -->
    <el-dialog
      v-model="dialogVisible"
      :title="isEdit ? '编辑车辆' : '新增车辆'"
      width="600px"
      top="5vh"
      destroy-on-close
    >
      <el-form ref="formRef" :model="form" :rules="formRules" label-width="90px">
        <!-- 车辆封面上传 -->
        <el-form-item label="车辆封面">
          <div class="cover-upload-area">
            <div v-if="form.image" class="cover-preview">
              <el-image :src="form.image" fit="cover" style="width: 100%; height: 100%; border-radius: 6px" />
              <div class="cover-mask">
                <el-button type="primary" size="small" circle :icon="EditPen" @click="garageImageInput?.click()" />
                <el-button type="danger" size="small" circle :icon="Delete" @click="form.image = ''" />
              </div>
            </div>
            <div v-else class="cover-placeholder" @click="garageImageInput?.click()">
              <el-icon :size="32"><Plus /></el-icon>
              <span>上传封面图</span>
            </div>
            <input ref="garageImageInput" type="file" accept="image/*" style="display: none" @change="handleGarageImage" />
            <div class="cover-tip">
              <span>支持 jpg/png 格式，建议尺寸 640×400</span>
              <el-input v-model="form.image" placeholder="或直接输入图片URL" size="small" style="margin-top: 8px" clearable />
            </div>
          </div>
        </el-form-item>

        <el-form-item label="选择车型">
          <div style="display: flex; gap: 8px">
            <el-select v-model="form.vehicle_param_id" placeholder="选择已有车型（自动带出参数）" style="flex: 1" @change="handleVehicleParamSelect" clearable>
              <el-option v-for="p in vehicleParams" :key="p.id" :label="`${p.brand} ${p.model}`" :value="p.id" />
            </el-select>
            <el-button type="primary" @click="openAddVehicleParamDialog">+ 补录新车型</el-button>
          </div>
        </el-form-item>
        <el-row :gutter="16">
          <el-col :span="12">
            <el-form-item label="品牌" prop="brand">
              <el-select v-model="form.brand" placeholder="选择品牌" style="width: 100%">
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
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" :loading="submitLoading" @click="handleSubmit">确定</el-button>
      </template>
    </el-dialog>

    <!-- 补录新车型弹窗 -->
    <el-dialog v-model="addVehicleParamVisible" title="补录新车型" width="600px" destroy-on-close>
      <el-form ref="vehicleParamFormRef" :model="vehicleParamForm" :rules="vehicleParamRules" label-width="100px">
        <el-row :gutter="16">
          <el-col :span="12">
            <el-form-item label="品牌" prop="brand">
              <el-select v-model="vehicleParamForm.brand" placeholder="选择品牌" style="width: 100%">
                <el-option v-for="b in brands" :key="b" :label="b" :value="b" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="车型" prop="model">
              <el-input v-model="vehicleParamForm.model" placeholder="输入车型名称" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-form-item label="车型图片" prop="image">
          <el-input v-model="vehicleParamForm.image" placeholder="输入图片URL" />
        </el-form-item>
        <el-row :gutter="16">
          <el-col :span="12">
            <el-form-item label="类型" prop="category">
              <el-select v-model="vehicleParamForm.category" placeholder="选择车型类型" style="width: 100%">
                <el-option label="轿车" value="轿车" />
                <el-option label="SUV" value="SUV" />
                <el-option label="跑车" value="跑车" />
                <el-option label="MPV" value="MPV" />
                <el-option label="皮卡" value="皮卡" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="指导价(万)" prop="price">
              <el-input v-model="vehicleParamForm.price" placeholder="例如：99.80万" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-form-item label="变速箱">
          <el-input v-model="vehicleParamForm.transmission" placeholder="例如：8挡手自一体" />
        </el-form-item>
        <el-form-item label="驱动方式">
          <el-input v-model="vehicleParamForm.drivetrain" placeholder="例如：四驱/后驱" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="addVehicleParamVisible = false">取消</el-button>
        <el-button type="primary" :loading="addParamLoading" @click="handleAddVehicleParam">保存并关联</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { Search, Refresh, Plus, Picture, EditPen, Delete } from '@element-plus/icons-vue'
import { getCarList, deleteCar, saveCar, brands, statuses, colors, get_all_vehicle_params } from '@/api/garage'

const loading = ref(false)
const vehicleParams = ref([])
const submitLoading = ref(false)
const dialogVisible = ref(false)
const isEdit = ref(false)
const formRef = ref(null)
const garageImageInput = ref(null)
const tableData = ref([])
const addVehicleParamVisible = ref(false)
const addParamLoading = ref(false)
const vehicleParamFormRef = ref(null)
const vehicleParamForm = reactive({
  brand: '',
  model: '',
  image: '',
  category: '',
  price: '',
  transmission: '',
  drivetrain: '',
})
const vehicleParamRules = {
  brand: [{ required: true, message: '请选择品牌', trigger: 'change' }],
  model: [{ required: true, message: '请输入车型名称', trigger: 'blur' }],
  category: [{ required: true, message: '请选择车型类型', trigger: 'change' }],
  price: [{ required: true, message: '请输入指导价', trigger: 'blur' }],
}

const searchForm = reactive({ keyword: '', brand: '', status: '' })
const pagination = reactive({ page: 1, pageSize: 10, total: 0 })

const form = reactive({
  id: null,
  vehicle_param_id: null,
  brand: '',
  model: '',
  year: 2024,
  color: '',
  price: 0,
  mileage: 0,
  status: '在库',
  master: '',
  image: '',
})

const formRules = {
  brand: [{ required: true, message: '请选择品牌', trigger: 'change' }],
  model: [{ required: true, message: '请输入车型', trigger: 'blur' }],
  year: [{ required: true, message: '请选择年份', trigger: 'change' }],
  color: [{ required: true, message: '请选择颜色', trigger: 'change' }],
  price: [{ required: true, message: '请输入价格', trigger: 'blur' }],
  status: [{ required: true, message: '请选择状态', trigger: 'change' }],
}

function statusTagType(status) {
  const map = { '在库': 'success', '已售': 'info', '维修中': 'warning', '预订中': 'primary' }
  return map[status] || ''
}

async function fetchData() {
  loading.value = true
  try {
    const res = await getCarList({
      page: pagination.page,
      pageSize: pagination.pageSize,
      ...searchForm,
    })
    tableData.value = res.list
    pagination.total = res.total
  } finally {
    loading.value = false
  }
}

function handleSearch() {
  pagination.page = 1
  fetchData()
}

function resetSearch() {
  searchForm.keyword = ''
  searchForm.brand = ''
  searchForm.status = ''
  handleSearch()
}

function openDialog(row) {
  isEdit.value = !!row
  if (row) {
    Object.assign(form, { ...row })
  } else {
    Object.assign(form, {
      id: null, vehicle_param_id: null, brand: '', model: '', year: 2024, color: '',
      price: 0, mileage: 0, status: '在库', master: '', image: '',
    })
  }
  dialogVisible.value = true
}

async function handleSubmit() {
  const valid = await formRef.value.validate().catch(() => false)
  if (!valid) return

  submitLoading.value = true
  try {
    await saveCar({ ...form })
    ElMessage.success(isEdit.value ? '编辑成功' : '新增成功')
    dialogVisible.value = false
    fetchData()
  } catch {
    ElMessage.error('操作失败')
  } finally {
    submitLoading.value = false
  }
}

function handleDelete(row) {
  ElMessageBox.confirm(`确定删除 ${row.model} 吗？`, '删除确认', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
  }).then(async () => {
    await deleteCar(row.id)
    ElMessage.success('删除成功')
    fetchData()
  }).catch(() => {})
}

function handleGarageImage(e) {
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

async function handleVehicleParamSelect(param_id) {
  if (!param_id) return
  const { get_vehicle_param_by_id } = await import('@/api/garage')
  const param = await get_vehicle_param_by_id(param_id)
  if (param) {
    form.brand = param.brand
    form.model = param.model
    form.price = parseFloat(param.price)
    form.image = param.image
  }
}

async function loadVehicleParams() {
  vehicleParams.value = await get_all_vehicle_params()
}

function openAddVehicleParamDialog() {
  // 预填充当前表单已输入的品牌和车型
  vehicleParamForm.brand = form.brand
  vehicleParamForm.model = form.model
  vehicleParamForm.image = form.image
  addVehicleParamVisible.value = true
}

async function handleAddVehicleParam() {
  const valid = await vehicleParamFormRef.value.validate().catch(() => false)
  if (!valid) return

  addParamLoading.value = true
  try {
    const { saveVehicleParam } = await import('@/api/vehicle')
    const res = await saveVehicleParam({
      ...vehicleParamForm,
      engine: { type: '', power: '', torque: '', displacement: '' },
      dimensions: { length: 0, width: 0, height: 0, wheelbase: 0 },
      weight: 0,
      fuelConsumption: '',
      acceleration: '',
      topSpeed: '',
    })
    // 重新加载车型列表
    await loadVehicleParams()
    // 自动关联新添加的车型
    form.vehicle_param_id = res.id || vehicleParams.value[vehicleParams.value.length - 1]?.id
    await handleVehicleParamSelect(form.vehicle_param_id)
    ElMessage.success('新车型补录成功，已自动关联到当前车辆')
    addVehicleParamVisible.value = false
    // 重置新车型表单
    Object.assign(vehicleParamForm, {
      brand: '', model: '', image: '', category: '', price: '', transmission: '', drivetrain: '',
    })
  } catch (e) {
    ElMessage.error('补录失败，请重试')
  } finally {
    addParamLoading.value = false
  }
}

onMounted(() => {
  fetchData()
  loadVehicleParams()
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
    }
  }

  .price-text {
    color: $--color-danger;
    font-weight: 600;
  }

  .table-car-image {
    width: 80px;
    height: 50px;
    border-radius: 4px;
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
    border-radius: 4px;
    color: $text-placeholder;
    gap: 2px;
    margin: 0 auto;

    .empty-text {
      font-size: 11px;
      line-height: 1;
    }
  }

  .pagination-wrap {
    display: flex;
    justify-content: flex-end;
    margin-top: $spacing-md;
    padding-top: $spacing-md;
    border-top: 1px solid #ebeef5;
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
        inset: 0;
        background: rgba(0, 0, 0, 0.5);
        display: flex;
        align-items: center;
        justify-content: center;
        gap: $spacing-xs;
        opacity: 0;
        transition: opacity 0.25s;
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
      gap: 6px;
      cursor: pointer;
      color: $text-secondary;
      font-size: 13px;
      transition: all 0.25s;
      flex-shrink: 0;

      &:hover {
        border-color: $--color-primary;
        color: $--color-primary;
      }
    }

    .cover-tip {
      flex: 1;
      font-size: 12px;
      color: $text-secondary;
      line-height: 1.6;
    }
  }
}
</style>
