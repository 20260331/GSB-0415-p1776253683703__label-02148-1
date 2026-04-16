// Mock 数据 — 大师车库
const brands = ['奔驰', '宝马', '奥迪', '保时捷', '法拉利', '兰博基尼', '特斯拉', '蔚来', '理想', '小鹏']
const statuses = ['在库', '已售', '维修中', '预订中']
const colors = ['极地白', '曜石黑', '火山红', '天际蓝', '星光银', '墨绿', '香槟金']

// 每个品牌对应一张固定的汽车主题图片
const brandImages = {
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

const defaultCarImage = 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=320&h=200&fit=crop'

function randomItem(arr) {
  return arr[Math.floor(Math.random() * arr.length)]
}

function generateCars(count = 50) {
  // 加载车型参数，建立品牌+车型匹配映射
  let vehicleParams = []
  try {
    vehicleParams = require('./vehicle').vehicleParams
  } catch (e) {}
  
  const brandModelMatchMap = {}
  vehicleParams.forEach(param => {
    const key = `${param.brand}_${param.model}`.toLowerCase()
    brandModelMatchMap[key] = param.id
  })

  const cars = []
  for (let i = 1; i <= count; i++) {
    const brand = randomItem(brands)
    const modelSuffix = [
      'S 500 L',      // 奔驰 - 匹配参数库id:1
      '7系 740Li',    // 宝马 - 匹配参数库id:2
      'A8L 55 TFSI',  // 奥迪 - 匹配参数库id:3
      'Cayenne',      // 保时捷 - 匹配参数库id:4
      'F8 Tributo',   // 法拉利 - 匹配参数库id:6
      'Urus',         // 兰博基尼 - 匹配参数库id:8
      'Model S Plaid',// 特斯拉 - 匹配参数库id:5
      'ES8',          // 蔚来 - 匹配参数库id:7
      'L9',           // 理想 - 无匹配
      'P7'            // 小鹏 - 无匹配
    ][brands.indexOf(brand)]
    const model = `${brand} ${modelSuffix}`
    // 尝试匹配车型参数ID
    const matchKey = `${brand}_${model}`.toLowerCase()
    const vehicle_param_id = brandModelMatchMap[matchKey] || null

    cars.push({
      id: i,
      vehicle_param_id,
      brand,
      model,
      year: 2020 + Math.floor(Math.random() * 5),
      color: randomItem(colors),
      price: (Math.random() * 200 + 20).toFixed(2),
      mileage: Math.floor(Math.random() * 100000),
      status: randomItem(statuses),
      image: brandImages[brand] || defaultCarImage,
      master: `大师${String.fromCharCode(65 + (i % 26))}`,
      createTime: new Date(Date.now() - Math.random() * 86400000 * 365).toISOString().split('T')[0],
    })
  }
  return cars
}

const allCars = generateCars(50)

export function getCarList({ page = 1, pageSize = 10, keyword = '', status = '', brand = '' } = {}) {
  return new Promise((resolve) => {
    setTimeout(() => {
      let filtered = [...allCars]
      if (keyword) {
        filtered = filtered.filter(
          (c) => c.model.includes(keyword) || c.master.includes(keyword) || c.brand.includes(keyword)
        )
      }
      if (status) {
        filtered = filtered.filter((c) => c.status === status)
      }
      if (brand) {
        filtered = filtered.filter((c) => c.brand === brand)
      }
      // 与首页「最近入库」一致：按入库时间降序，最新在前
      filtered.sort((a, b) => (b.createTime || '').localeCompare(a.createTime || ''))
      const total = filtered.length
      const start = (page - 1) * pageSize
      const list = filtered.slice(start, start + pageSize)
      resolve({ list, total, page, pageSize })
    }, 400)
  })
}

export function deleteCar(id) {
  return new Promise((resolve) => {
    setTimeout(() => {
      const idx = allCars.findIndex((c) => c.id === id)
      if (idx > -1) allCars.splice(idx, 1)
      resolve({ success: true })
    }, 300)
  })
}

export function saveCar(car) {
  return new Promise((resolve) => {
    setTimeout(() => {
      if (car.id) {
        const idx = allCars.findIndex((c) => c.id === car.id)
        if (idx > -1) Object.assign(allCars[idx], car)
      } else {
        car.id = allCars.length + 1
        car.createTime = new Date().toISOString().split('T')[0]
        allCars.unshift(car)
      }
      resolve({ success: true })
    }, 300)
  })
}

/**
 * 根据车型参数ID获取车型详情
 * @param {number} param_id - 车型参数ID
 * @returns {Promise<Object>} 车型详情对象
 */
export function get_vehicle_param_by_id(param_id) {
  return new Promise((resolve) => {
    setTimeout(() => {
      const { vehicleParams } = require('./vehicle')
      const param = vehicleParams.find(p => p.id === param_id)
      resolve(param || null)
    }, 200)
  })
}

/**
 * 获取所有车型参数列表
 * @returns {Promise<Array>} 车型参数列表
 */
export function get_all_vehicle_params() {
  return new Promise((resolve) => {
    setTimeout(() => {
      const { vehicleParams } = require('./vehicle')
      resolve([...vehicleParams])
    }, 200)
  })
}

/**
 * 当车型参数更新时，同步更新关联车辆的展示信息
 * @param {Object} updated_param - 更新后的车型参数
 * @returns {Promise<Object>} 更新结果
 */
export function sync_vehicle_param_changes(updated_param) {
  return new Promise((resolve) => {
    setTimeout(() => {
      // 更新所有关联该车型的车辆信息
      allCars.forEach(car => {
        if (car.vehicle_param_id === updated_param.id) {
          car.brand = updated_param.brand
          car.model = updated_param.model
          car.image = updated_param.image
          car.price = updated_param.price
        }
      })
      resolve({ success: true, updated_count: allCars.filter(c => c.vehicle_param_id === updated_param.id).length })
    }, 300)
  })
}

export { brands, statuses, colors, allCars }
