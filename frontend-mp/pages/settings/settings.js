// pages/settings/settings.js
const app = getApp()

Page({
  data: {
    userInfo: null,
    settings: {
      notification: true,
      promotion: true
    },
    cacheSize: '0KB'
  },

  onLoad() {
    this.loadData()
  },

  loadData() {
    const userInfo = app.globalData.userInfo
    this.setData({ userInfo })
    this.calculateCache()
  },

  // 计算缓存
  calculateCache() {
    wx.getStorageInfo({
      success: (res) => {
        const size = res.currentSize
        let sizeText = ''
        if (size < 1024) {
          sizeText = size + 'KB'
        } else {
          sizeText = (size / 1024).toFixed(2) + 'MB'
        }
        this.setData({ cacheSize: sizeText })
      }
    })
  },

  // 切换通知
  onNotificationChange(e) {
    this.setData({
      'settings.notification': e.detail.value
    })
  },

  // 切换促销
  onPromotionChange(e) {
    this.setData({
      'settings.promotion': e.detail.value
    })
  },

  // 清除缓存
  onClearCache() {
    wx.showModal({
      title: '提示',
      content: '确定清除缓存？',
      success: (res) => {
        if (res.confirm) {
          wx.clearStorage({
            success: () => {
              this.setData({ cacheSize: '0KB' })
              wx.showToast({
                title: '清除成功',
                icon: 'success'
              })
            }
          })
        }
      }
    })
  },

  // 关于我们
  onAbout() {
    wx.showModal({
      title: 'Coffee Bean',
      content: '版本 1.0.0\n品味每一杯的温度\n\n© 2024 Coffee Bean',
      showCancel: false
    })
  },

  // 用户协议
  onUserAgreement() {
    wx.showModal({
      title: '用户协议',
      content: '感谢您使用Coffee Bean小程序。使用本服务即表示您同意遵守我们的服务条款和隐私政策。',
      showCancel: false
    })
  },

  // 隐私政策
  onPrivacyPolicy() {
    wx.showModal({
      title: '隐私政策',
      content: '我们重视您的隐私。您的个人信息将被安全保存，仅用于提供更好的服务体验。',
      showCancel: false
    })
  },

  // 退出登录
  onLogout() {
    wx.showModal({
      title: '提示',
      content: '确定退出登录？',
      success: (res) => {
        if (res.confirm) {
          wx.clearStorageSync()
          app.globalData.userInfo = null
          app.globalData.isLogin = false
          app.globalData.cart = []
          
          wx.showToast({
            title: '已退出登录',
            icon: 'success',
            success: () => {
              setTimeout(() => {
                wx.switchTab({
                  url: '/pages/home/home'
                })
              }, 1500)
            }
          })
        }
      }
    })
  }
})
