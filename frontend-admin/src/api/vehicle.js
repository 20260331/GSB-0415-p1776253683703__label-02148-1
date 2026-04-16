// Mock 数据 — 车型参数

// 品牌固定图片映射（汽车主题）
const brandImageMap = {
  '奔驰': 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=320&h=200&fit=crop',
  '宝马': 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=320&h=200&fit=crop',
  '奥迪': 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=320&h=200&fit=crop',
  '保时捷': 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=320&h=200&fit=crop',
  '特斯拉': 'https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=320&h=200&fit=crop',
  '法拉利': 'https://images.unsplash.com/photo-1592198084033-aade902d1aae?w=320&h=200&fit=crop',
  '蔚来': 'https://images.unsplash.com/photo-1619767886558-efdc259cde1a?w=320&h=200&fit=crop',
  '兰博基尼': 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=320&h=200&fit=crop',
}

const defaultVehicleImage = 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=320&h=200&fit=crop'

const vehicleParamCallbacks = []

const vehicleParams = [
  {
    id: 1,
    brand: '奔驰',
    model: 'S 500 L',
    category: '轿车',
    image: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=320&h=200&fit=crop',
    engine: { type: '3.0T 直列六缸', power: '367马力', torque: '500N·m', displacement: '2999cc' },
    transmission: '9挡手自一体',
    drivetrain: '后驱',
    dimensions: { length: 5289, width: 1921, height: 1503, wheelbase: 3216 },
    weight: 2075,
    fuelConsumption: '8.2L/100km',
    acceleration: '5.2s',
    topSpeed: '250km/h',
    price: '146.80万',
  },
  {
    id: 2,
    brand: '宝马',
    model: '7系 740Li',
    category: '轿车',
    image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=320&h=200&fit=crop',
    engine: { type: '3.0T 直列六缸', power: '381马力', torque: '520N·m', displacement: '2998cc' },
    transmission: '8挡手自一体',
    drivetrain: '后驱',
    dimensions: { length: 5391, width: 1950, height: 1548, wheelbase: 3215 },
    weight: 2100,
    fuelConsumption: '8.6L/100km',
    acceleration: '5.3s',
    topSpeed: '250km/h',
    price: '136.80万',
  },
  {
    id: 3,
    brand: '奥迪',
    model: 'A8L 55 TFSI',
    category: '轿车',
    image: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=320&h=200&fit=crop',
    engine: { type: '3.0T V6', power: '340马力', torque: '500N·m', displacement: '2995cc' },
    transmission: '8挡手自一体',
    drivetrain: '四驱',
    dimensions: { length: 5322, width: 1945, height: 1485, wheelbase: 3128 },
    weight: 2060,
    fuelConsumption: '8.5L/100km',
    acceleration: '5.6s',
    topSpeed: '250km/h',
    price: '119.80万',
  },
  {
    id: 4,
    brand: '保时捷',
    model: 'Cayenne',
    category: 'SUV',
    image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=320&h=200&fit=crop',
    engine: { type: '3.0T V6', power: '340马力', torque: '450N·m', displacement: '2995cc' },
    transmission: '8挡手自一体',
    drivetrain: '四驱',
    dimensions: { length: 4926, width: 1983, height: 1673, wheelbase: 2895 },
    weight: 2030,
    fuelConsumption: '9.2L/100km',
    acceleration: '5.9s',
    topSpeed: '248km/h',
    price: '91.30万',
  },
  {
    id: 5,
    brand: '特斯拉',
    model: 'Model S Plaid',
    category: '轿车',
    image: 'https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=320&h=200&fit=crop',
    engine: { type: '三电机纯电', power: '1020马力', torque: '1420N·m', displacement: '纯电' },
    transmission: '单速变速箱',
    drivetrain: '四驱',
    dimensions: { length: 4970, width: 1964, height: 1445, wheelbase: 2960 },
    weight: 2162,
    fuelConsumption: '纯电',
    acceleration: '2.1s',
    topSpeed: '322km/h',
    price: '89.99万',
  },
  {
    id: 6,
    brand: '法拉利',
    model: 'F8 Tributo',
    category: '跑车',
    image: 'https://images.unsplash.com/photo-1592198084033-aade902d1aae?w=320&h=200&fit=crop',
    engine: { type: '3.9T V8', power: '720马力', torque: '770N·m', displacement: '3902cc' },
    transmission: '7挡双离合',
    drivetrain: '后驱',
    dimensions: { length: 4611, width: 1979, height: 1206, wheelbase: 2650 },
    weight: 1435,
    fuelConsumption: '14.4L/100km',
    acceleration: '2.9s',
    topSpeed: '340km/h',
    price: '298.80万',
  },
  {
    id: 7,
    brand: '蔚来',
    model: 'ES8',
    category: 'SUV',
    image: 'https://images.unsplash.com/photo-1619767886558-efdc259cde1a?w=320&h=200&fit=crop',
    engine: { type: '双电机纯电', power: '544马力', torque: '725N·m', displacement: '纯电' },
    transmission: '单速变速箱',
    drivetrain: '四驱',
    dimensions: { length: 5099, width: 1989, height: 1750, wheelbase: 3070 },
    weight: 2495,
    fuelConsumption: '纯电',
    acceleration: '4.1s',
    topSpeed: '200km/h',
    price: '52.80万',
  },
  {
    id: 8,
    brand: '兰博基尼',
    model: 'Urus',
    category: 'SUV',
    image: 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=320&h=200&fit=crop',
    engine: { type: '4.0T V8', power: '650马力', torque: '850N·m', displacement: '3996cc' },
    transmission: '8挡手自一体',
    drivetrain: '四驱',
    dimensions: { length: 5112, width: 2016, height: 1638, wheelbase: 3003 },
    weight: 2200,
    fuelConsumption: '12.7L/100km',
    acceleration: '3.6s',
    topSpeed: '305km/h',
    price: '294.00万',
  },
]

export function getVehicleParams({ keyword = '', category = '', brand = '' } = {}) {
  return new Promise((resolve) => {
    setTimeout(() => {
      let filtered = [...vehicleParams]
      if (keyword) {
        filtered = filtered.filter((v) => v.model.includes(keyword) || v.brand.includes(keyword))
      }
      if (category) {
        filtered = filtered.filter((v) => v.category === category)
      }
      if (brand) {
        filtered = filtered.filter((v) => v.brand === brand)
      }
      resolve({ list: filtered, total: filtered.length })
    }, 400)
  })
}

export function saveVehicleParam(param) {
  return new Promise((resolve) => {
    setTimeout(() => {
      if (param.id) {
        const idx = vehicleParams.findIndex((v) => v.id === param.id)
        if (idx > -1) Object.assign(vehicleParams[idx], param)
      } else {
        param.id = vehicleParams.length + 1
        vehicleParams.unshift(param)
      }
      notifyVehicleParamChange(param)
      resolve({ success: true })
    }, 300)
  })
}

export function deleteVehicleParam(id) {
  return new Promise((resolve) => {
    setTimeout(() => {
      const idx = vehicleParams.findIndex((v) => v.id === id)
      if (idx > -1) vehicleParams.splice(idx, 1)
      resolve({ success: true })
    }, 300)
  })
}

export function getVehicleParamById(id) {
  return new Promise((resolve) => {
    setTimeout(() => {
      const param = vehicleParams.find((v) => v.id === id)
      resolve(param || null)
    }, 100)
  })
}

export function getVehicleParamByBrandAndModel(brand, model) {
  return new Promise((resolve) => {
    setTimeout(() => {
      const param = vehicleParams.find((v) => v.brand === brand && v.model === model)
      resolve(param || null)
    }, 100)
  })
}

export function getAllVehicleParams() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([...vehicleParams])
    }, 100)
  })
}

export function onVehicleParamChange(callback) {
  vehicleParamCallbacks.push(callback)
  return () => {
    const idx = vehicleParamCallbacks.indexOf(callback)
    if (idx > -1) vehicleParamCallbacks.splice(idx, 1)
  }
}

function notifyVehicleParamChange(param) {
  vehicleParamCallbacks.forEach((cb) => cb(param))
}

export const categories = ['轿车', 'SUV', '跑车', 'MPV', '皮卡']
export const paramBrands = ['奔驰', '宝马', '奥迪', '保时捷', '法拉利', '兰博基尼', '特斯拉', '蔚来', '理想', '小鹏']
export { vehicleParams }
