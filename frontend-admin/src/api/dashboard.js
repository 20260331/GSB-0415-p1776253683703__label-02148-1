// 首页看板 — 数据全部从 garage / vehicle mock 中派生
import { all_cars } from './garage'
import { vehicle_params } from './vehicle'

/**
 * 获取统计卡片数据
 * @returns {Promise<{ total_cars: number, total_models: number, total_brands: number, in_stock_cars: number, total_masters: number }>} 统计数据
 */
export function get_dashboard_stats() {
  return new Promise((resolve) => {
    setTimeout(() => {
      const in_stock = all_cars.filter((c) => c.status === '在库').length
      const masters = [...new Set(all_cars.map((c) => c.master))].length
      resolve({
        total_cars: all_cars.length,
        total_models: vehicle_params.length,
        total_brands: [...new Set(all_cars.map((c) => c.brand))].length,
        in_stock_cars: in_stock,
        total_masters: masters,
      })
    }, 300)
  })
}

/**
 * 获取品牌分布（饼图）
 * @returns {Promise<Array<{ name: string, value: number }>>} 品牌分布数据
 */
export function get_brand_distribution() {
  return new Promise((resolve) => {
    setTimeout(() => {
      const map = {}
      all_cars.forEach((c) => {
        map[c.brand] = (map[c.brand] || 0) + 1
      })
      const data = Object.entries(map)
        .map(([name, value]) => ({ name, value }))
        .sort((a, b) => b.value - a.value)
      resolve(data)
    }, 300)
  })
}

/**
 * 获取状态分布（饼图）
 * @returns {Promise<Array<{ name: string, value: number }>>} 状态分布数据
 */
export function get_status_distribution() {
  return new Promise((resolve) => {
    setTimeout(() => {
      const map = {}
      all_cars.forEach((c) => {
        map[c.status] = (map[c.status] || 0) + 1
      })
      resolve(Object.entries(map).map(([name, value]) => ({ name, value })))
    }, 300)
  })
}

/**
 * 获取最近入库车辆
 * @returns {Promise<Array>} 最近入库的6辆车
 */
export function get_recent_cars() {
  return new Promise((resolve) => {
    setTimeout(() => {
      const sorted = [...all_cars].sort((a, b) => b.create_time.localeCompare(a.create_time))
      resolve(sorted.slice(0, 6))
    }, 300)
  })
}

/**
 * 获取大师排行
 * @returns {Promise<Array<{ name: string, cars: number, brands: number }>>} 大师排行数据（前5名）
 */
export function get_top_masters() {
  return new Promise((resolve) => {
    setTimeout(() => {
      const map = {}
      all_cars.forEach((c) => {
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
