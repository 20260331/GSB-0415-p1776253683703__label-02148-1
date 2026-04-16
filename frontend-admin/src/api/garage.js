import { vehicle_params } from './vehicle'

const brands = ['奔驰', '宝马', '奥迪', '保时捷', '法拉利', '兰博基尼', '特斯拉', '蔚来', '理想', '小鹏']
const statuses = ['在库', '已售', '维修中', '预订中']
const colors = ['极地白', '曜石黑', '火山红', '天际蓝', '星光银', '墨绿', '香槟金']

const brand_images = {
  '奔驰': 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=320&h=200&fit=crop',
  '宝马': 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=320&h=200&fit=crop',
  '奥迪': 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=320&h=200&fit=crop',
  '保时捷': 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=320&h=200&fit=crop',
  '法拉利': 'https://images.unsplash.com/photo-1592198084033-aade902d1aae?w=320&h=200&fit=crop',
  '兰博基尼': 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=320&h=200&fit=crop',
  '特斯拉': 'https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=320&h=200&fit=crop',
  '蔚来': 'https://images.unsplash.com/photo-1619767886558-efdc259cde1a?w=320&h=200&fit=crop',
  '理想': 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=320&h=200&fit=crop',
  '小鹏': 'https://images.unsplash.com/photo-1617788138017-80ad40651399?w=320&h=200&fit=crop',
}

const default_car_image = 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=320&h=200&fit=crop'

function random_item(arr) {
  return arr[Math.floor(Math.random() * arr.length)]
}

function generate_cars(count = 50) {
  const cars = []
  const models = ['S级', 'E级', 'A6L', 'Cayenne', '488', 'Urus', 'Model S', 'ES8', 'L9', 'P7']
  for (let i = 0; i < count; i++) {
    const brand = random_item(brands)
    const brandIndex = brands.indexOf(brand)
    const model = `${brand} ${models[brandIndex]}`
    const matched_param = vehicle_params.find(p => p.brand === brand && p.model.includes(model.split(' ')[1]))
    cars.push({
      id: i + 1,
      vehicle_param_id: matched_param?.id || null,
      brand,
      model,
      color: random_item(colors),
      year: 2020 + Math.floor(Math.random() * 6),
      price: (Math.random() * 100 + 20).toFixed(2),
      mileage: Math.floor(Math.random() * 100000),
      status: random_item(statuses),
      image: brand_images[brand] || default_car_image,
      master: `大师${String.fromCharCode(65 + (i % 26))}`,
      create_time: new Date(Date.now() - Math.random() * 86400000 * 365).toISOString().split('T')[0],
    })
  }
  return cars
}

const all_cars = generate_cars(50)

function merge_vehicle_param(car) {
  if (car.vehicle_param_id) {
    const vehicle_param = vehicle_params.find(p => p.id === car.vehicle_param_id)
    if (vehicle_param) {
      return {
        ...car,
        brand: vehicle_param.brand,
        model: vehicle_param.model,
        image: vehicle_param.image,
        price: vehicle_param.price ? parseFloat(vehicle_param.price) : car.price,
      }
    }
  }
  return car
}

/**
 * 获取车库车辆列表
 * @param {Object} params - 查询参数
 * @param {number} [params.page=1] - 页码
 * @param {number} [params.page_size=10] - 每页数量
 * @param {string} [params.keyword=''] - 搜索关键词
 * @param {string} [params.status=''] - 车辆状态
 * @param {string} [params.brand=''] - 品牌
 * @returns {Promise<{ list: Array, total: number, page: number, page_size: number }>} 分页结果
 */
export function get_car_list({ page = 1, page_size = 10, keyword = '', status = '', brand = '' } = {}) {
  return new Promise((resolve) => {
    setTimeout(() => {
      let filtered = [...all_cars]
      if (keyword) {
        filtered = filtered.filter((c) => c.model.includes(keyword) || c.brand.includes(keyword) || c.master.includes(keyword))
      }
      if (status) {
        filtered = filtered.filter((c) => c.status === status)
      }
      if (brand) {
        filtered = filtered.filter((c) => c.brand === brand)
      }
      filtered.sort((a, b) => (b.create_time || '').localeCompare(a.create_time || ''))
      const total = filtered.length
      const start = (page - 1) * page_size
      const list = filtered.slice(start, start + page_size).map(merge_vehicle_param)
      resolve({ list, total, page, page_size })
    }, 400)
  })
}

/**
 * 删除车辆
 * @param {number} id - 车辆ID
 * @returns {Promise<{ success: boolean }>} 删除结果
 */
export function delete_car(id) {
  return new Promise((resolve) => {
    setTimeout(() => {
      const idx = all_cars.findIndex((c) => c.id === id)
      if (idx > -1) all_cars.splice(idx, 1)
      resolve({ success: true })
    }, 300)
  })
}

/**
 * 保存车辆信息（新增或更新）
 * @param {Object} car - 车辆信息
 * @param {number} [car.id] - 车辆ID（更新时需要）
 * @param {number} [car.vehicle_param_id] - 车型参数ID
 * @param {string} car.brand - 品牌
 * @param {string} car.model - 车型
 * @param {string} car.color - 颜色
 * @param {number} car.year - 年份
 * @param {number} car.price - 价格（万元）
 * @param {number} car.mileage - 里程（km）
 * @param {string} car.status - 状态
 * @param {string} car.image - 图片URL
 * @param {string} car.master - 负责大师
 * @returns {Promise<{ success: boolean, data: Object }>} 保存结果
 */
export function save_car(car) {
  return new Promise((resolve) => {
    setTimeout(() => {
      if (car.id) {
        const idx = all_cars.findIndex((c) => c.id === car.id)
        if (idx > -1) Object.assign(all_cars[idx], car)
      } else {
        car.id = all_cars.length + 1
        car.create_time = new Date().toISOString().split('T')[0]
        all_cars.unshift(car)
      }
      resolve({ success: true, data: car })
    }, 300)
  })
}

/**
 * 根据ID获取车辆详情
 * @param {number} id - 车辆ID
 * @returns {Promise<Object|null>} 车辆详情
 */
export function get_car_by_id(id) {
  return new Promise((resolve) => {
    setTimeout(() => {
      const car = all_cars.find((c) => c.id === id)
      resolve(car ? merge_vehicle_param(car) : null)
    }, 200)
  })
}

export { brands, statuses, colors, all_cars }
