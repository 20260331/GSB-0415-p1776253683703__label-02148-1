<template>
  <div class="dashboard-page">
    <!-- 统计卡片 -->
    <el-row :gutter="16" class="stat-row">
      <el-col :xs="12" :sm="6" v-for="item in statCards" :key="item.label">
        <div class="stat-card" :style="{ borderLeft: `4px solid ${item.color}` }">
          <div class="stat-icon" :style="{ background: item.bg }">
            <el-icon :size="26" :color="item.color"><component :is="item.icon" /></el-icon>
          </div>
          <div class="stat-info">
            <div class="stat-value">{{ item.value }}</div>
            <div class="stat-label">{{ item.label }}</div>
          </div>
        </div>
      </el-col>
    </el-row>

    <!-- 图表行 -->
    <el-row :gutter="16" class="chart-row">
      <el-col :xs="24" :lg="12">
        <div class="page-card">
          <div class="card-header"><h3>品牌分布</h3></div>
          <div ref="pieChartRef" class="chart-container"></div>
        </div>
      </el-col>
      <el-col :xs="24" :lg="12">
        <div class="page-card">
          <div class="card-header"><h3>车辆状态</h3></div>
          <div ref="statusChartRef" class="chart-container"></div>
        </div>
      </el-col>
    </el-row>

    <!-- 最近入库：横向平铺 -->
    <div class="page-card recent-section">
      <div class="card-header">
        <h3>最近入库</h3>
        <el-tooltip placement="top" :show-after="300">
          <template #content>
            <span>{{ recentTip }}</span>
          </template>
        </el-tooltip>
      </div>
      <p class="recent-tip-text">{{ recentTip }}</p>
      <div class="recent-cars-row">
        <div
          v-for="car in recentCars"
          :key="car.id"
          class="recent-car-card"
        >
          <div class="car-card-brand">{{ car.brand }}</div>
          <div class="car-card-model" :title="car.model">{{ car.model }}</div>
          <el-tag :type="statusType(car.status)" size="small" class="car-card-status">{{ car.status }}</el-tag>
          <div class="car-card-meta">负责：{{ car.master }}</div>
          <div class="car-card-time">入库：{{ car.create_time }}</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, nextTick } from 'vue'
import * as echarts from 'echarts'
import {
  get_dashboard_stats,
  get_brand_distribution,
  get_status_distribution,
  get_recent_cars,
} from '@/api/dashboard'

const pieChartRef = ref(null)
const statusChartRef = ref(null)
let pieChart = null
let statusChart = null

const statCards = ref([])
const recentCars = ref([])
const recentTip = ref('以下为按入库时间倒序展示的最近 6 条车辆记录，便于快速查看最新入库情况。')

function statusType(s) {
  return { '在库': 'success', '已售': 'info', '维修中': 'warning', '预订中': 'primary' }[s] || ''
}

const PIE_COLORS = ['#409eff', '#67c23a', '#e6a23c', '#f56c6c', '#909399', '#9c27b0', '#00bcd4', '#ff9800']

function initPie(el, data, colors = PIE_COLORS) {
  if (!el || !data?.length) return null
  const chart = echarts.init(el)
  chart.setOption({
    tooltip: { trigger: 'item', formatter: '{b}: {c} ({d}%)' },
    legend: { bottom: 0, type: 'scroll' },
    color: colors,
    series: [{
      type: 'pie',
      radius: ['38%', '62%'],
      center: ['50%', '44%'],
      itemStyle: { borderRadius: 5, borderColor: '#fff', borderWidth: 2 },
      label: { show: false },
      emphasis: { label: { show: true, fontSize: 13, fontWeight: 'bold' } },
      data,
    }],
  })
  return chart
}

function handleResize() {
  pieChart?.resize()
  statusChart?.resize()
}

onMounted(async () => {
  const [stats, brandData, statusData, cars] = await Promise.all([
    get_dashboard_stats(),
    get_brand_distribution(),
    get_status_distribution(),
    get_recent_cars(),
  ])

  statCards.value = [
    { label: '车辆总数', value: stats.total_cars, icon: 'Van', color: '#409eff', bg: 'rgba(64,158,255,0.1)' },
    { label: '车型数量', value: stats.total_models, icon: 'Setting', color: '#67c23a', bg: 'rgba(103,194,58,0.1)' },
    { label: '品牌数量', value: stats.total_brands, icon: 'Collection', color: '#e6a23c', bg: 'rgba(230,162,60,0.1)' },
    { label: '在库车辆', value: stats.in_stock_cars, icon: 'Box', color: '#f56c6c', bg: 'rgba(245,108,108,0.1)' },
  ]

  recentCars.value = cars

  await nextTick()
  if (pieChartRef.value && brandData?.length) {
    pieChart = initPie(pieChartRef.value, brandData)
  }
  if (statusChartRef.value && statusData?.length) {
    statusChart = initPie(statusChartRef.value, statusData, ['#67c23a', '#909399', '#e6a23c', '#409eff'])
  }

  window.addEventListener('resize', handleResize)
})

onUnmounted(() => {
  window.removeEventListener('resize', handleResize)
  pieChart?.dispose()
  statusChart?.dispose()
})
</script>

<style lang="scss" scoped>
@import '@/styles/variables.scss';

.dashboard-page {
  .stat-row { margin-bottom: $spacing-md; }

  .stat-card {
    background: $bg-card;
    border-radius: $radius-md;
    box-shadow: $shadow-sm;
    padding: 20px;
    display: flex;
    align-items: center;
    gap: $spacing-md;
    transition: all 0.25s;

    &:hover { box-shadow: $shadow-md; transform: translateY(-2px); }

    .stat-icon {
      width: 50px; height: 50px;
      border-radius: $radius-md;
      display: flex; align-items: center; justify-content: center;
      flex-shrink: 0;
    }
    .stat-info {
      flex: 1;
      .stat-value { font-size: 26px; font-weight: 700; color: $text-primary; line-height: 1.2; }
      .stat-label { font-size: 13px; color: $text-secondary; margin-top: 4px; }
    }
  }

  .chart-row { margin-bottom: $spacing-md; }

  .page-card {
    background: $bg-card;
    border-radius: $radius-md;
    box-shadow: $shadow-sm;
    padding: $spacing-lg;
    margin-bottom: $spacing-md;
  }

  .card-header {
    display: flex; justify-content: space-between; align-items: center;
    margin-bottom: $spacing-md;
    h3 { font-size: 16px; font-weight: 600; color: $text-primary; margin: 0; }
  }

  .chart-container { height: 300px; width: 100%; min-height: 280px; display: block; }

  .recent-section {
    .card-header { margin-bottom: 8px; }
    .tip-icon { color: $text-secondary; cursor: help; font-size: 16px; margin-left: 4px; }
    .recent-tip-text {
      font-size: 13px; color: $text-secondary; margin: 0 0 16px 0; line-height: 1.6;
    }
    .recent-cars-row {
      display: flex; flex-wrap: wrap; gap: 16px;
    }
    .recent-car-card {
      flex: 1; min-width: 160px; max-width: 220px;
      padding: 14px; border-radius: $radius-md;
      background: #f8f9fb; border: 1px solid #ebeef5;
      transition: all 0.2s;
      &:hover { border-color: $--color-primary; background: #f0f7ff; }
      .car-card-brand { font-size: 14px; font-weight: 600; color: $text-primary; margin-bottom: 4px; }
      .car-card-model { font-size: 13px; color: $text-secondary; margin-bottom: 8px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
      .car-card-status { margin-bottom: 6px; }
      .car-card-meta, .car-card-time { font-size: 12px; color: $text-secondary; }
    }
  }
}
</style>
