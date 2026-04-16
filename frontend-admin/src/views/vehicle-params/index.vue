<template>
  <div class="vehicle-params-page">
    <!-- 搜索栏 -->
    <div class="page-card">
      <div class="search-bar">
        <el-input
          v-model="searchForm.keyword"
          placeholder="搜索车型/品牌"
          clearable
          style="width: 220px"
          :prefix-icon="Search"
          @keyup.enter="handleSearch"
        />
        <el-select v-model="searchForm.brand" placeholder="品牌" clearable style="width: 140px">
          <el-option v-for="b in paramBrands" :key="b" :label="b" :value="b" />
        </el-select>
        <el-select v-model="searchForm.category" placeholder="类型" clearable style="width: 120px">
          <el-option v-for="c in categories" :key="c" :label="c" :value="c" />
        </el-select>
        <el-button type="primary" :icon="Search" @click="handleSearch">搜索</el-button>
        <el-button :icon="Refresh" @click="resetSearch">重置</el-button>
        <div style="flex: 1"></div>
        <el-button type="warning" :icon="ScaleToOriginal" :disabled="compareList.length < 2" @click="showCompare = true">
          对比 ({{ compareList.length }})
        </el-button>
        <el-button type="primary" :icon="Plus" @click="openDialog()">新增车型</el-button>
      </div>
    </div>

    <!-- 车型卡片列表 -->
    <div v-loading="loading" class="cards-grid">
      <div
        v-for="item in vehicleList"
        :key="item.id"
        class="vehicle-card"
        :class="{ selected: isSelected(item.id) }"
      >
        <div class="card-check">
          <el-checkbox :model-value="isSelected(item.id)" @change="toggleCompare(item)" />
        </div>
        <div class="card-image">
          <el-image v-if="item.image" :src="item.image" fit="cover" lazy style="width: 100%; height: 180px">
            <template #error>
              <div class="img-error"><el-icon :size="32"><Picture /></el-icon></div>
            </template>
          </el-image>
          <div v-else class="img-empty">
            <el-icon :size="36"><Picture /></el-icon>
            <span>暂无图片</span>
          </div>
          <el-tag class="card-category" size="small" effect="dark">{{ item.category }}</el-tag>
        </div>
        <div class="card-body">
          <div class="card-title">
            <span class="brand">{{ item.brand || '--' }}</span>
            <span class="model">{{ item.model || '--' }}</span>
          </div>
          <div class="card-price">{{ item.price || '暂无报价' }}</div>
          <div class="card-specs">
            <div class="spec-item">
              <span class="spec-label">发动机</span>
              <span class="spec-value">{{ item.engine?.type || '--' }}</span>
            </div>
            <div class="spec-item">
              <span class="spec-label">马力</span>
              <span class="spec-value">{{ item.engine?.power || '--' }}</span>
            </div>
            <div class="spec-item">
              <span class="spec-label">变速箱</span>
              <span class="spec-value">{{ item.transmission || '--' }}</span>
            </div>
            <div class="spec-item">
              <span class="spec-label">驱动</span>
              <span class="spec-value">{{ item.drivetrain || '--' }}</span>
            </div>
            <div class="spec-item">
              <span class="spec-label">百公里加速</span>
              <span class="spec-value highlight">{{ item.acceleration || '--' }}</span>
            </div>
            <div class="spec-item">
              <span class="spec-label">最高时速</span>
              <span class="spec-value">{{ item.topSpeed || '--' }}</span>
            </div>
          </div>
          <div class="card-actions">
            <el-button type="primary" text size="small" @click="openDetail(item)">详情</el-button>
            <el-button type="primary" text size="small" @click="openDialog(item)">编辑</el-button>
            <el-button type="danger" text size="small" @click="handleDelete(item)">删除</el-button>
          </div>
        </div>
      </div>
    </div>

    <div v-if="vehicleList.length === 0 && !loading" class="empty-state">
      <el-empty description="暂无车型数据" />
    </div>

    <!-- 参数对比弹窗 -->
    <el-dialog v-model="showCompare" title="车型参数对比" width="900px" top="5vh" destroy-on-close>
      <el-table :data="compareTableData" border stripe max-height="450">
        <el-table-column prop="param" label="参数项" width="140" fixed />
        <el-table-column
          v-for="car in compareList"
          :key="car.id"
          :label="`${car.brand} ${car.model}`"
          min-width="180"
          align="center"
        >
          <template #default="{ row }">
            {{ row[car.id] }}
          </template>
        </el-table-column>
      </el-table>
      <template #footer>
        <el-button @click="showCompare = false">关闭</el-button>
        <el-button type="danger" @click="compareList = []; showCompare = false">清空对比</el-button>
      </template>
    </el-dialog>

    <!-- 详情弹窗 -->
    <el-dialog v-model="showDetail" title="车型详情" width="750px" top="5vh" destroy-on-close class="detail-dialog">
      <div v-if="detailItem" class="detail-content">
        <div class="detail-header">
          <div class="detail-image">
            <el-image v-if="detailItem.image" :src="detailItem.image" fit="cover" style="width: 100%; height: 100%; border-radius: 8px" />
            <div v-else class="detail-img-empty">
              <el-icon :size="48"><Picture /></el-icon>
              <span>暂无图片</span>
            </div>
          </div>
          <div class="detail-info">
            <h2>{{ detailItem.brand || '--' }} {{ detailItem.model || '--' }}</h2>
            <el-tag effect="plain" style="margin-bottom: 12px;width: 100px">{{ detailItem.category || '--' }}</el-tag>
            <div class="detail-price">{{ detailItem.price || '暂无报价' }}</div>
            <div class="detail-highlights">
              <div class="highlight-item">
                <span class="hl-label">百公里加速</span>
                <span class="hl-value">{{ detailItem.acceleration || '--' }}</span>
              </div>
              <div class="highlight-item">
                <span class="hl-label">最高时速</span>
                <span class="hl-value">{{ detailItem.topSpeed || '--' }}</span>
              </div>
              <div class="highlight-item">
                <span class="hl-label">驱动方式</span>
                <span class="hl-value">{{ detailItem.drivetrain || '--' }}</span>
              </div>
            </div>
          </div>
        </div>
        <el-divider />
        <el-descriptions :column="2" border size="default" title="详细参数" class="detail-descriptions">
          <el-descriptions-item label="发动机">{{ detailItem.engine?.type || '--' }}</el-descriptions-item>
          <el-descriptions-item label="马力">{{ detailItem.engine?.power || '--' }}</el-descriptions-item>
          <el-descriptions-item label="扭矩">{{ detailItem.engine?.torque || '--' }}</el-descriptions-item>
          <el-descriptions-item label="排量">{{ detailItem.engine?.displacement || '--' }}</el-descriptions-item>
          <el-descriptions-item label="变速箱">{{ detailItem.transmission || '--' }}</el-descriptions-item>
          <el-descriptions-item label="驱动方式">{{ detailItem.drivetrain || '--' }}</el-descriptions-item>
          <el-descriptions-item label="长(mm)">{{ detailItem.dimensions?.length || '--' }}</el-descriptions-item>
          <el-descriptions-item label="宽(mm)">{{ detailItem.dimensions?.width || '--' }}</el-descriptions-item>
          <el-descriptions-item label="高(mm)">{{ detailItem.dimensions?.height || '--' }}</el-descriptions-item>
          <el-descriptions-item label="轴距(mm)">{{ detailItem.dimensions?.wheelbase || '--' }}</el-descriptions-item>
          <el-descriptions-item label="整备质量(kg)">{{ detailItem.weight || '--' }}</el-descriptions-item>
          <el-descriptions-item label="油耗">{{ detailItem.fuelConsumption || '--' }}</el-descriptions-item>
          <el-descriptions-item label="百公里加速">{{ detailItem.acceleration || '--' }}</el-descriptions-item>
          <el-descriptions-item label="最高时速">{{ detailItem.topSpeed || '--' }}</el-descriptions-item>
          <el-descriptions-item label="指导价" :span="2">{{ detailItem.price || '暂无报价' }}</el-descriptions-item>
        </el-descriptions>
      </div>
    </el-dialog>

    <!-- 新增/编辑弹窗 -->
    <el-dialog v-model="dialogVisible" :title="isEdit ? '编辑车型' : '新增车型'" width="700px" top="5vh" destroy-on-close>
      <el-form ref="formRef" :model="form" :rules="formRules" label-width="100px">
        <!-- 车辆封面上传 -->
        <el-form-item label="车辆封面" prop="image">
          <div class="cover-upload-area">
            <div v-if="form.image" class="cover-preview">
              <el-image :src="form.image" fit="cover" style="width: 100%; height: 100%; border-radius: 6px" />
              <div class="cover-mask">
                <el-button type="primary" size="small" circle :icon="EditPen" @click="triggerImageInput('vehicle')" />
                <el-button type="danger" size="small" circle :icon="Delete" @click="form.image = ''" />
              </div>
            </div>
            <div v-else class="cover-placeholder" @click="triggerImageInput('vehicle')">
              <el-icon :size="32"><Plus /></el-icon>
              <span>上传封面图</span>
            </div>
            <input ref="vehicleImageInput" type="file" accept="image/*" style="display: none" @change="(e) => handleImageSelect(e, 'vehicle')" />
            <div class="cover-tip">
              <span>支持 jpg/png 格式，建议尺寸 640×400</span>
              <el-input v-model="form.image" placeholder="或直接输入图片URL" size="small" style="margin-top: 8px" clearable />
            </div>
          </div>
        </el-form-item>

        <el-row :gutter="16">
          <el-col :span="12">
            <el-form-item label="品牌" prop="brand">
              <el-select v-model="form.brand" placeholder="选择品牌" style="width: 100%">
                <el-option v-for="b in paramBrands" :key="b" :label="b" :value="b" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="车型" prop="model">
              <el-input v-model="form.model" placeholder="输入车型" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="16">
          <el-col :span="12">
            <el-form-item label="类型" prop="category">
              <el-select v-model="form.category" placeholder="选择类型" style="width: 100%">
                <el-option v-for="c in categories" :key="c" :label="c" :value="c" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="指导价" prop="price">
              <el-input v-model="form.price" placeholder="如: 146.80万" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-divider content-position="left" style="margin-bottom: 30px">动力参数</el-divider>
        <el-row :gutter="16">
          <el-col :span="12">
            <el-form-item label="发动机类型">
              <el-input v-model="form.engine.type" placeholder="如: 3.0T V6" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="马力">
              <el-input v-model="form.engine.power" placeholder="如: 367马力" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="16">
          <el-col :span="12">
            <el-form-item label="扭矩">
              <el-input v-model="form.engine.torque" placeholder="如: 500N·m" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="变速箱">
              <el-input v-model="form.transmission" placeholder="如: 9挡手自一体" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="16">
          <el-col :span="12">
            <el-form-item label="驱动方式">
              <el-input v-model="form.drivetrain" placeholder="如: 四驱" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="百公里加速">
              <el-input v-model="form.acceleration" placeholder="如: 5.2s" />
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" :loading="submitLoading" @click="handleSubmit">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { Search, Refresh, Plus, Picture, ScaleToOriginal, EditPen, Delete } from '@element-plus/icons-vue'
import {
  getVehicleParams,
  saveVehicleParam,
  deleteVehicleParam,
  categories,
  paramBrands,
} from '@/api/vehicle'

const loading = ref(false)
const submitLoading = ref(false)
const dialogVisible = ref(false)
const showCompare = ref(false)
const showDetail = ref(false)
const isEdit = ref(false)
const formRef = ref(null)
const vehicleImageInput = ref(null)
const vehicleList = ref([])
const compareList = ref([])
const detailItem = ref(null)

const searchForm = reactive({ keyword: '', brand: '', category: '' })

const defaultForm = () => ({
  id: null,
  brand: '',
  model: '',
  category: '',
  image: '',
  price: '',
  engine: { type: '', power: '', torque: '', displacement: '' },
  transmission: '',
  drivetrain: '',
  dimensions: { length: 0, width: 0, height: 0, wheelbase: 0 },
  weight: 0,
  fuelConsumption: '',
  acceleration: '',
  topSpeed: '',
})

const form = reactive(defaultForm())

const formRules = {
  brand: [{ required: true, message: '请选择品牌', trigger: 'change' }],
  model: [{ required: true, message: '请输入车型', trigger: 'blur' }],
  category: [{ required: true, message: '请选择类型', trigger: 'change' }],
}

function isSelected(id) {
  return compareList.value.some((c) => c.id === id)
}

function toggleCompare(item) {
  const idx = compareList.value.findIndex((c) => c.id === item.id)
  if (idx > -1) {
    compareList.value.splice(idx, 1)
  } else {
    if (compareList.value.length >= 4) {
      ElMessage.warning('最多对比4款车型')
      return
    }
    compareList.value.push(item)
  }
}

const compareTableData = computed(() => {
  if (compareList.value.length < 2) return []
  const params = [
    { param: '类型', key: (c) => c.category },
    { param: '发动机', key: (c) => c.engine.type },
    { param: '马力', key: (c) => c.engine.power },
    { param: '扭矩', key: (c) => c.engine.torque },
    { param: '排量', key: (c) => c.engine.displacement },
    { param: '变速箱', key: (c) => c.transmission },
    { param: '驱动方式', key: (c) => c.drivetrain },
    { param: '长(mm)', key: (c) => c.dimensions.length },
    { param: '宽(mm)', key: (c) => c.dimensions.width },
    { param: '高(mm)', key: (c) => c.dimensions.height },
    { param: '轴距(mm)', key: (c) => c.dimensions.wheelbase },
    { param: '整备质量(kg)', key: (c) => c.weight },
    { param: '油耗', key: (c) => c.fuelConsumption },
    { param: '百公里加速', key: (c) => c.acceleration },
    { param: '最高时速', key: (c) => c.topSpeed },
    { param: '指导价', key: (c) => c.price },
  ]
  return params.map((p) => {
    const row = { param: p.param }
    compareList.value.forEach((car) => {
      row[car.id] = p.key(car)
    })
    return row
  })
})

async function fetchData() {
  loading.value = true
  try {
    const res = await getVehicleParams(searchForm)
    vehicleList.value = res.list
  } finally {
    loading.value = false
  }
}

function handleSearch() {
  fetchData()
}

function resetSearch() {
  searchForm.keyword = ''
  searchForm.brand = ''
  searchForm.category = ''
  fetchData()
}

function openDetail(item) {
  detailItem.value = item
  showDetail.value = true
}

function openDialog(row) {
  isEdit.value = !!row
  if (row) {
    Object.assign(form, JSON.parse(JSON.stringify(row)))
  } else {
    Object.assign(form, defaultForm())
  }
  dialogVisible.value = true
}

async function handleSubmit() {
  const valid = await formRef.value.validate().catch(() => false)
  if (!valid) return

  submitLoading.value = true
  try {
    await saveVehicleParam({ ...form, engine: { ...form.engine }, dimensions: { ...form.dimensions } })
    ElMessage.success(isEdit.value ? '编辑成功' : '新增成功')
    dialogVisible.value = false
    fetchData()
  } catch {
    ElMessage.error('操作失败')
  } finally {
    submitLoading.value = false
  }
}

function handleDelete(item) {
  ElMessageBox.confirm(`确定删除 ${item.brand} ${item.model} 吗？`, '删除确认', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
  }).then(async () => {
    await deleteVehicleParam(item.id)
    ElMessage.success('删除成功')
    compareList.value = compareList.value.filter((c) => c.id !== item.id)
    fetchData()
  }).catch(() => {})
}

function triggerImageInput(type) {
  if (type === 'vehicle') vehicleImageInput.value?.click()
}

function handleImageSelect(e, type) {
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

onMounted(() => fetchData())
</script>

<style lang="scss" scoped>
@import '@/styles/variables.scss';

.vehicle-params-page {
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
  .cards-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
    gap: $spacing-md;
    margin-bottom: $spacing-md;
  }

  .vehicle-card {
    background: $bg-card;
    border-radius: $radius-md;
    box-shadow: $shadow-sm;
    overflow: hidden;
    transition: all 0.3s ease;
    position: relative;
    border: 2px solid transparent;
    display: flex;
    flex-direction: column;
    height: 460px;

    &:hover {
      box-shadow: $shadow-md;
      transform: translateY(-4px);
    }

    &.selected {
      border-color: $--color-primary;
    }

    .card-check {
      position: absolute;
      top: $spacing-sm;
      left: $spacing-sm;
      z-index: 2;
      border-radius: $radius-sm;
      padding: 2px 6px;
    }

    .card-image {
      position: relative;
      overflow: hidden;
      height: 180px;
      flex-shrink: 0;

      .card-category {
        position: absolute;
        top: $spacing-sm;
        right: $spacing-sm;
      }

      .img-error {
        width: 100%;
        height: 180px;
        background: #f5f7fa;
        display: flex;
        align-items: center;
        justify-content: center;
        color: $text-placeholder;
      }

      .img-empty {
        width: 100%;
        height: 180px;
        background: linear-gradient(135deg, #f0f2f5 0%, #e8eaed 100%);
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 8px;
        color: $text-placeholder;
        font-size: 13px;
      }
    }

    .card-body {
      padding: $spacing-md;
      flex: 1;
      display: flex;
      flex-direction: column;

      .card-title {
        margin-bottom: $spacing-xs;

        .brand {
          font-size: 13px;
          color: $text-secondary;
          margin-right: $spacing-xs;
        }

        .model {
          font-size: 16px;
          font-weight: 600;
          color: $text-primary;
        }
      }

      .card-price {
        font-size: 18px;
        font-weight: 700;
        color: $--color-danger;
        margin-bottom: $spacing-sm;
      }

      .card-specs {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 6px;
        margin-bottom: $spacing-sm;
        padding: $spacing-sm;
        background: #f8f9fb;
        border-radius: $radius-sm;
        flex: 1;
        min-height: 110px;

        .spec-item {
          display: flex;
          flex-direction: column;

          .spec-label {
            font-size: 11px;
            color: $text-secondary;
          }

          .spec-value {
            font-size: 13px;
            color: $text-primary;
            font-weight: 500;

            &.highlight {
              color: $--color-primary;
              font-weight: 700;
            }
          }
        }
      }

      .card-actions {
        display: flex;
        justify-content: flex-end;
        gap: 4px;
        border-top: 1px solid #ebeef5;
        padding-top: $spacing-xs;
        margin-top: auto;
      }
    }
  }

  .empty-state {
    padding: 60px 0;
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

  .detail-content {
    h2 {
      font-size: 22px;
      color: $text-primary;
      margin: 0 0 8px 0;
    }

    .detail-header {
      display: flex;
      gap: 24px;
    }

    .detail-image {
      width: 280px;
      height: 200px;
      flex-shrink: 0;
      border-radius: 8px;
      overflow: hidden;
      border: 1px solid #ebeef5;
    }

    .detail-img-empty {
      width: 100%;
      height: 100%;
      background: linear-gradient(135deg, #f0f2f5 0%, #e8eaed 100%);
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 8px;
      color: $text-placeholder;
      font-size: 14px;
    }

    .detail-info {
      flex: 1;
      display: flex;
      flex-direction: column;
    }

    .detail-descriptions {
      :deep(.el-descriptions__label) {
        width: 105px;
        min-width: 105px;
      }
    }

    .detail-price {
      font-size: 24px;
      font-weight: 700;
      color: $--color-danger;
      margin-bottom: 16px;
    }

    .detail-highlights {
      display: flex;
      gap: 20px;
      padding: 12px 16px;
      background: #f8f9fb;
      border-radius: $radius-sm;

      .highlight-item {
        display: flex;
        flex-direction: column;
        gap: 4px;

        .hl-label {
          font-size: 12px;
          color: $text-secondary;
        }

        .hl-value {
          font-size: 15px;
          font-weight: 600;
          color: $--color-primary;
        }
      }
    }
  }
}
.el-divider--horizontal {
  margin: 10px 0;
}
</style>
