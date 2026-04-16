import { onVehicleParamChange, getVehicleParamById } from './vehicle'

const brands = ['奔驰', '宝马', '奥迪', '保时捷', '法拉利', '兰博基尼', '特斯拉', '蔚来', '理想', '小鹏']
const statuses = ['在库', '已售', '维修中', '预订中']
const colors = ['极地白', '曜石黑', '火山红', '天际蓝', '星光银', '墨绿', '香槟金']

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
  const cars = []
  const modelMapping = {
    '奔驰': { model: 'S 500 L', vehicleParamId: 1 },
    '宝马': { model: '7系 740Li', vehicleParamId: 2 },
    '奥迪': { model: 'A8L 55 TFSI', vehicleParamId: 3 },
    '保时捷': { model: 'Cayenne', vehicleParamId: 4 },
    '法拉利': { model: 'F8 Tributo', vehicleParamId: 6 },
    '兰博基尼': { model: 'Urus', vehicleParamId: 8 },
    '特斯拉': { model: 'Model S Plaid', vehicleParamId: 5 },
    '蔚来': { model: 'ES8', vehicleParamId: 7 },
    '理想': { model: 'L9', vehicleParamId: null },
    '小鹏': { model: 'P7', vehicleParamId: null },
  }
  for (let i = 1; i <= count; i++) {
    const brand = randomItem(brands)
    const mapping = modelMapping[brand] || { model: '未知车型', vehicleParamId: null }
    cars.push({
      id: i,
      brand,
      model: mapping.model,
      vehicle_param_id: mapping.vehicleParamId,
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

onVehicleParamChange((updatedParam) => {
  allCars.forEach((car) => {
    if (car.vehicle_param_id === updatedParam.id) {
      car.brand = updatedParam.brand
      car.model = updatedParam.model
      car.image = updatedParam.image
    }
  })
})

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
      filtered.sort((a, b) => (b.createTime || '').localeCompare(a.createTime || ''))
      const total = filtered.length
      const start = (page - 1) * pageSize
      const list = filtered.slice(start, start + pageSize)
      resolve({ list, total, page, pageSize })
    }, 400)
  })
}

export function getCarById(id) {
  return new Promise((resolve) => {
    setTimeout(() => {
      const car = allCars.find((c) => c.id === id)
      resolve(car || null)
    }, 100)
  })
}

export function getCarsByVehicleParamId(vehicleParamId) {
  return new Promise((resolve) => {
    setTimeout(() => {
      const cars = allCars.filter((c) => c.vehicle_param_id === vehicleParamId)
      resolve(cars)
    }, 100)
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
    setTimeout(async () => {
      if (car.vehicle_param_id) {
        const param = await getVehicleParamById(car.vehicle_param_id)
        if (param) {
          car.brand = param.brand
          car.model = param.model
          car.image = param.image
        }
      }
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

export { brands, statuses, colors, allCars }
