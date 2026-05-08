/**
 * 工具函数集合
 */

/**
 * 格式化时间
 * @param {Date|string|number} date 时间对象或时间戳
 * @param {string} format 格式化模板
 * @returns {string}
 */
const formatTime = (date, format = 'YYYY-MM-DD HH:mm:ss') => {
  if (!date) return ''
  
  const d = new Date(date)
  if (isNaN(d.getTime())) return ''
  
  const year = d.getFullYear()
  const month = d.getMonth() + 1
  const day = d.getDate()
  const hour = d.getHours()
  const minute = d.getMinutes()
  const second = d.getSeconds()
  
  const pad = n => n.toString().padStart(2, '0')
  
  return format
    .replace('YYYY', year)
    .replace('MM', pad(month))
    .replace('DD', pad(day))
    .replace('HH', pad(hour))
    .replace('mm', pad(minute))
    .replace('ss', pad(second))
}

/**
 * 格式化价格
 * @param {number} price 价格（分）
 * @param {boolean} showSymbol 是否显示符号
 * @returns {string}
 */
const formatPrice = (price, showSymbol = true) => {
  if (typeof price !== 'number') return showSymbol ? '¥0.00' : '0.00'
  const formatted = price.toFixed(2)
  return showSymbol ? `¥${formatted}` : formatted
}

/**
 * 防抖函数
 * @param {Function} fn 要执行的函数
 * @param {number} delay 延迟时间
 * @returns {Function}
 */
const debounce = (fn, delay = 300) => {
  let timer = null
  return function (...args) {
    if (timer) clearTimeout(timer)
    timer = setTimeout(() => {
      fn.apply(this, args)
    }, delay)
  }
}

/**
 * 节流函数
 * @param {Function} fn 要执行的函数
 * @param {number} interval 间隔时间
 * @returns {Function}
 */
const throttle = (fn, interval = 300) => {
  let lastTime = 0
  return function (...args) {
    const now = Date.now()
    if (now - lastTime >= interval) {
      lastTime = now
      fn.apply(this, args)
    }
  }
}

/**
 * 生成唯一ID
 * @returns {string}
 */
const generateId = () => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2, 9)
}

/**
 * 生成订单号
 * @returns {string}
 */
const generateOrderNo = () => {
  const now = new Date()
  const year = now.getFullYear()
  const month = (now.getMonth() + 1).toString().padStart(2, '0')
  const day = now.getDate().toString().padStart(2, '0')
  const random = Math.floor(Math.random() * 10000).toString().padStart(4, '0')
  return `CB${year}${month}${day}${Date.now().toString().slice(-6)}${random}`
}

/**
 * 深拷贝
 * @param {*} obj 要拷贝的对象
 * @returns {*}
 */
const deepClone = (obj) => {
  if (obj === null || typeof obj !== 'object') return obj
  
  if (Array.isArray(obj)) {
    return obj.map(item => deepClone(item))
  }
  
  const cloned = {}
  for (const key in obj) {
    if (Object.prototype.hasOwnProperty.call(obj, key)) {
      cloned[key] = deepClone(obj[key])
    }
  }
  return cloned
}

/**
 * 计算距离显示
 * @param {number} distance 距离（米）
 * @returns {string}
 */
const formatDistance = (distance) => {
  if (typeof distance !== 'number') return ''
  if (distance < 1000) {
    return `${Math.round(distance)}m`
  }
  return `${(distance / 1000).toFixed(1)}km`
}

/**
 * 获取订单状态文本
 * @param {number} status 订单状态码
 * @returns {string}
 */
const getOrderStatusText = (status) => {
  const statusMap = {
    0: '待付款',
    1: '待制作',
    2: '制作中',
    3: '待取餐',
    4: '已完成',
    5: '已取消'
  }
  return statusMap[status] || '未知状态'
}

/**
 * 获取订单状态颜色
 * @param {number} status 订单状态码
 * @returns {string}
 */
const getOrderStatusColor = (status) => {
  const colorMap = {
    0: '#FAAD14',
    1: '#1890FF',
    2: '#722ED1',
    3: '#52C41A',
    4: '#999999',
    5: '#999999'
  }
  return colorMap[status] || '#999999'
}

/**
 * 检查是否是空对象
 * @param {object} obj
 * @returns {boolean}
 */
const isEmptyObject = (obj) => {
  return Object.keys(obj).length === 0
}

/**
 * rpx转px
 * @param {number} rpx
 * @returns {number}
 */
const rpxToPx = (rpx) => {
  const systemInfo = wx.getSystemInfoSync()
  return rpx * (systemInfo.windowWidth / 750)
}

module.exports = {
  formatTime,
  formatPrice,
  debounce,
  throttle,
  generateId,
  generateOrderNo,
  deepClone,
  formatDistance,
  getOrderStatusText,
  getOrderStatusColor,
  isEmptyObject,
  rpxToPx
}
