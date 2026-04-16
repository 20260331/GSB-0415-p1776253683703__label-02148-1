// 首页看板 — 数据全部从 garage / vehicle mock 中派生
import { allCars } from './garage'
import { vehicleParams } from './vehicle'

/** 统计卡片：车辆总数、车型数、品牌数、在库车辆 */
export function getDashboardStats() {
  return new Promise((resolve) => {
    setTimeout(() => {
      const inStock = allCars.filter((c) => c.status === '在库').length
      const masters = [...new Set(allCars.map((c) => c.master))].length
      resolve({
        totalCars: allCars.length,
        totalModels: vehicleParams.length,
        totalBrands: [...new Set(allCars.map((c) => c.brand))].length,
        inStockCars: inStock,
        totalMasters: masters,
      })
    }, 300)
  })
}

/** 品牌分布（饼图）— 按 garage 实际数据统计 */
export function getBrandDistribution() {
  return new Promise((resolve) => {
    setTimeout(() => {
      const map = {}
      allCars.forEach((c) => {
        map[c.brand] = (map[c.brand] || 0) + 1
      })
      const data = Object.entries(map)
        .map(([name, value]) => ({ name, value }))
        .sort((a, b) => b.value - a.value)
      resolve(data)
    }, 300)
  })
}

/** 状态分布（饼图）— 按 garage 实际数据统计 */
export function getStatusDistribution() {
  return new Promise((resolve) => {
    setTimeout(() => {
      const map = {}
      allCars.forEach((c) => {
        map[c.status] = (map[c.status] || 0) + 1
      })
      resolve(Object.entries(map).map(([name, value]) => ({ name, value })))
    }, 300)
  })
}

/** 最近入库车辆 — 取 garage 最新 6 条 */
export function getRecentCars() {
  return new Promise((resolve) => {
    setTimeout(() => {
      const sorted = [...allCars].sort((a, b) => b.createTime.localeCompare(a.createTime))
      resolve(sorted.slice(0, 6))
    }, 300)
  })
}

/** 大师排行 — 按管理车辆数排序，从 garage 实际数据聚合 */
export function getTopMasters() {
  return new Promise((resolve) => {
    setTimeout(() => {
      const map = {}
      allCars.forEach((c) => {
        if (!map[c.master]) map[c.master] = { name: c.master, cars: 0, brands: new Set() }
        map[c.master].cars++
        map[c.master].brands.add(c.brand)
      })
      const list = Object.values(map)
        .sort((a, b) => b.cars - a.cars)
        .slice(0, 5)
        .map((m) => ({ name: m.name, cars: m.cars, brands: m.brands.size }))
      resolve(list)
    }, 300)
  })
}
