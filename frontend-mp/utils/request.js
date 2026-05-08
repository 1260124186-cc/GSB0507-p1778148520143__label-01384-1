/**
 * 网络请求封装
 */

const BASE_URL = '' // 后端API地址，留空使用本地模拟数据

/**
 * 请求封装
 * @param {object} options 请求配置
 * @returns {Promise}
 */
const request = (options) => {
  return new Promise((resolve, reject) => {
    const token = wx.getStorageSync('token')
    
    wx.request({
      url: BASE_URL + options.url,
      method: options.method || 'GET',
      data: options.data || {},
      header: {
        'Content-Type': 'application/json',
        'Authorization': token ? `Bearer ${token}` : '',
        ...options.header
      },
      timeout: options.timeout || 15000,
      success: (res) => {
        if (res.statusCode === 200) {
          // 业务逻辑判断
          if (res.data.code === 0 || res.data.code === 200) {
            resolve(res.data)
          } else if (res.data.code === 401) {
            // token过期，清除登录状态
            wx.removeStorageSync('token')
            wx.removeStorageSync('userInfo')
            wx.showToast({
              title: '登录已过期，请重新登录',
              icon: 'none'
            })
            reject(res.data)
          } else {
            wx.showToast({
              title: res.data.message || '请求失败',
              icon: 'none'
            })
            reject(res.data)
          }
        } else {
          wx.showToast({
            title: '网络请求失败',
            icon: 'none'
          })
          reject(res)
        }
      },
      fail: (err) => {
        wx.showToast({
          title: '网络连接失败',
          icon: 'none'
        })
        reject(err)
      }
    })
  })
}

/**
 * GET请求
 */
const get = (url, data = {}, options = {}) => {
  return request({ url, method: 'GET', data, ...options })
}

/**
 * POST请求
 */
const post = (url, data = {}, options = {}) => {
  return request({ url, method: 'POST', data, ...options })
}

/**
 * PUT请求
 */
const put = (url, data = {}, options = {}) => {
  return request({ url, method: 'PUT', data, ...options })
}

/**
 * DELETE请求
 */
const del = (url, data = {}, options = {}) => {
  return request({ url, method: 'DELETE', data, ...options })
}

module.exports = {
  request,
  get,
  post,
  put,
  del
}
