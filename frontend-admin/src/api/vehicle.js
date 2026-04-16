const brand_image_map = {
  '奔驰': 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=320&h=200&fit=crop',
  '宝马': 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=320&h=200&fit=crop',
  '奥迪': 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=320&h=200&fit=crop',
  '保时捷': 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=320&h=200&fit=crop',
  '特斯拉': 'https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=320&h=200&fit=crop',
  '法拉利': 'https://images.unsplash.com/photo-1592198084033-aade902d1aae?w=320&h=200&fit=crop',
  '蔚来': 'https://images.unsplash.com/photo-1619767886558-efdc259cde1a?w=320&h=200&fit=crop',
  '兰博基尼': 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=320&h=200&fit=crop',
}

const default_vehicle_image = 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=320&h=200&fit=crop'

const vehicle_params = [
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
    fuel_consumption: '8.2L/100km',
    acceleration: '5.2s',
    top_speed: '250km/h',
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
    fuel_consumption: '8.6L/100km',
    acceleration: '5.3s',
    top_speed: '250km/h',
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
    fuel_consumption: '8.5L/100km',
    acceleration: '5.6s',
    top_speed: '250km/h',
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
    fuel_consumption: '9.2L/100km',
    acceleration: '5.9s',
    top_speed: '248km/h',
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
    fuel_consumption: '纯电',
    acceleration: '2.1s',
    top_speed: '322km/h',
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
    fuel_consumption: '14.4L/100km',
    acceleration: '2.9s',
    top_speed: '340km/h',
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
    fuel_consumption: '纯电',
    acceleration: '4.1s',
    top_speed: '200km/h',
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
    fuel_consumption: '12.7L/100km',
    acceleration: '3.6s',
    top_speed: '305km/h',
    price: '294.00万',
  },
]

/**
 * 获取车型参数列表
 * @param {Object} params - 查询参数
 * @param {string} [params.keyword=''] - 搜索关键词
 * @param {string} [params.category=''] - 车型分类
 * @param {string} [params.brand=''] - 品牌
 * @returns {Promise<{ list: Array, total: number }>} 车型参数列表
 */
export function get_vehicle_params({ keyword = '', category = '', brand = '' } = {}) {
  return new Promise((resolve) => {
    setTimeout(() => {
      let filtered = [...vehicle_params]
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

/**
 * 根据ID获取车型参数
 * @param {number} id - 车型参数ID
 * @returns {Promise<Object|null>} 车型参数
 */
export function get_vehicle_param_by_id(id) {
  return new Promise((resolve) => {
    setTimeout(() => {
      const vehicle = vehicle_params.find((v) => v.id === id)
      resolve(vehicle || null)
    }, 200)
  })
}

/**
 * 保存车型参数（新增或更新）
 * @param {Object} param - 车型参数
 * @param {number} [param.id] - 车型参数ID（更新时需要）
 * @param {string} param.brand - 品牌
 * @param {string} param.model - 车型
 * @param {string} param.category - 分类
 * @param {string} param.image - 图片URL
 * @param {Object} param.engine - 发动机信息
 * @param {string} param.transmission - 变速箱
 * @param {string} param.drivetrain - 驱动方式
 * @param {Object} param.dimensions - 尺寸
 * @param {number} param.weight - 重量(kg)
 * @param {string} param.fuel_consumption - 油耗
 * @param {string} param.acceleration - 百公里加速
 * @param {string} param.top_speed - 最高时速
 * @param {string} param.price - 价格
 * @returns {Promise<{ success: boolean, data: Object }>} 保存结果
 */
export function save_vehicle_param(param) {
  return new Promise((resolve) => {
    setTimeout(() => {
      if (param.id) {
        const idx = vehicle_params.findIndex((v) => v.id === param.id)
        if (idx > -1) Object.assign(vehicle_params[idx], param)
      } else {
        param.id = vehicle_params.length + 1
        vehicle_params.unshift(param)
      }
      resolve({ success: true, data: param })
    }, 300)
  })
}

/**
 * 删除车型参数
 * @param {number} id - 车型参数ID
 * @returns {Promise<{ success: boolean }>} 删除结果
 */
export function delete_vehicle_param(id) {
  return new Promise((resolve) => {
    setTimeout(() => {
      const idx = vehicle_params.findIndex((v) => v.id === id)
      if (idx > -1) vehicle_params.splice(idx, 1)
      resolve({ success: true })
    }, 300)
  })
}

/**
 * 获取车型选项列表（用于下拉选择）
 * @param {Object} params - 查询参数
 * @param {string} [params.brand=''] - 品牌筛选
 * @returns {Promise<Array<{ value: number, label: string, brand: string, model: string, category: string, image: string, price: string }>>} 车型选项列表
 */
export function get_vehicle_options({ brand = '' } = {}) {
  return new Promise((resolve) => {
    setTimeout(() => {
      let filtered = [...vehicle_params]
      if (brand) {
        filtered = filtered.filter((v) => v.brand === brand)
      }
      const options = filtered.map(v => ({
        value: v.id,
        label: `${v.brand} ${v.model}`,
        brand: v.brand,
        model: v.model,
        category: v.category,
        image: v.image,
        price: v.price,
      }))
      resolve(options)
    }, 200)
  })
}

/**
 * 获取车型参数详情
 * @param {number} id - 车型参数ID
 * @returns {Promise<Object|null>} 车型参数详情
 */
export function get_vehicle_param_detail(id) {
  return new Promise((resolve) => {
    setTimeout(() => {
      const vehicle = vehicle_params.find((v) => v.id === id)
      if (!vehicle) {
        resolve(null)
        return
      }
      resolve({
        id: vehicle.id,
        brand: vehicle.brand,
        model: vehicle.model,
        category: vehicle.category,
        image: vehicle.image,
        price: vehicle.price,
        engine: { ...vehicle.engine },
        transmission: vehicle.transmission,
        drivetrain: vehicle.drivetrain,
        dimensions: { ...vehicle.dimensions },
        weight: vehicle.weight,
        fuel_consumption: vehicle.fuel_consumption,
        acceleration: vehicle.acceleration,
        top_speed: vehicle.top_speed,
      })
    }, 200)
  })
}

export const categories = ['轿车', 'SUV', '跑车', 'MPV', '皮卡']
export const param_brands = ['奔驰', '宝马', '奥迪', '保时捷', '法拉利', '兰博基尼', '特斯拉', '蔚来', '理想', '小鹏']
export { vehicle_params }
