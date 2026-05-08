// pages/mine/mine.js
const app = getApp()
const store = require('../../utils/store')

Page({
  data: {
    // 用户信息
    userInfo: null,
    isLogin: false,
    
    // 功能网格
    functionGrid: [
      { id: 1, icon: '🎫', name: '优惠券', badge: '', value: 'coupons' },
      { id: 2, icon: '💰', name: '余额', badge: '', value: 'balance' },
      { id: 3, icon: '⭐', name: '积分', badge: '', value: 'points' },
      { id: 4, icon: '🎁', name: '礼品卡', badge: '', value: 'giftcard' }
    ],
    
    // 功能列表
    functionList: [
      { id: 1, icon: '📍', name: '收货地址', desc: '管理收货地址' },
      { id: 2, icon: '🏪', name: '常去门店', desc: '查看收藏的门店' },
      { id: 3, icon: '💳', name: '支付设置', desc: '管理支付方式' },
      { id: 4, icon: '📞', name: '联系客服', desc: '在线咨询' },
      { id: 5, icon: '⚙️', name: '设置', desc: '账户与隐私设置' },
      { id: 6, icon: '❓', name: '帮助中心', desc: '常见问题解答' }
    ],
    
    // 会员等级配置
    levelConfig: {
      1: { name: '普通会员', color: '#A0A0A0', nextLevel: 500 },
      2: { name: '白银会员', color: '#C0C0C0', nextLevel: 1500 },
      3: { name: '黄金会员', color: '#FFD700', nextLevel: 5000 },
      4: { name: '铂金会员', color: '#E5E4E2', nextLevel: 15000 },
      5: { name: '钻石会员', color: '#B9F2FF', nextLevel: null }
    }
  },

  onLoad() {
    this.loadUserInfo()
  },

  onShow() {
    this.loadUserInfo()
  },

  onPullDownRefresh() {
    this.loadUserInfo().then(() => {
      wx.stopPullDownRefresh()
    })
  },

  // 加载用户信息
  async loadUserInfo() {
    try {
      // 模拟获取用户信息
      const userInfo = store.userInfo
      
      // 计算会员进度
      const levelConfig = this.data.levelConfig[userInfo.level]
      const prevLevel = userInfo.level > 1 ? this.data.levelConfig[userInfo.level - 1].nextLevel : 0
      const currentPoints = userInfo.points - prevLevel
      const needPoints = levelConfig.nextLevel ? levelConfig.nextLevel - prevLevel : 0
      const progress = levelConfig.nextLevel ? Math.min((currentPoints / needPoints) * 100, 100) : 100
      
      // 更新功能网格数据
      const functionGrid = this.data.functionGrid.map(item => {
        if (item.value === 'coupons') {
          return { ...item, badge: userInfo.coupons > 0 ? `${userInfo.coupons}张` : '' }
        }
        if (item.value === 'balance') {
          return { ...item, badge: `¥${userInfo.balance}` }
        }
        if (item.value === 'points') {
          return { ...item, badge: `${userInfo.points}` }
        }
        return item
      })
      
      this.setData({
        userInfo: {
          ...userInfo,
          levelName: levelConfig.name,
          levelColor: levelConfig.color,
          progress,
          needPoints: levelConfig.nextLevel ? levelConfig.nextLevel - userInfo.points : 0
        },
        functionGrid,
        isLogin: true
      })
    } catch (error) {
      console.error('加载用户信息失败', error)
    }
  },

  // 点击用户头像/登录
  onUserTap() {
    if (!this.data.isLogin) {
      this.doLogin()
    } else {
      wx.navigateTo({
        url: '/pages/settings/settings'
      })
    }
  },

  // 登录
  doLogin() {
    wx.navigateTo({
      url: '/pages/login/login'
    })
  },

  // 点击功能网格
  onGridTap(e) {
    const { value } = e.currentTarget.dataset
    
    switch (value) {
      case 'coupons':
        wx.navigateTo({ url: '/pages/coupon/coupon' })
        break
      case 'balance':
        wx.showToast({ title: '余额: ¥' + this.data.userInfo.balance, icon: 'none' })
        break
      case 'points':
        wx.showToast({ title: '积分: ' + this.data.userInfo.points, icon: 'none' })
        break
      case 'giftcard':
        wx.showToast({ title: '暂无礼品卡', icon: 'none' })
        break
    }
  },

  // 点击功能列表
  onFunctionTap(e) {
    const { id } = e.currentTarget.dataset
    
    switch (id) {
      case 1:
        wx.navigateTo({ url: '/pages/address/address' })
        break
      case 2:
        wx.navigateTo({ url: '/pages/store-select/store-select' })
        break
      case 3:
        wx.navigateTo({ url: '/pages/settings/settings' })
        break
      case 4:
        // 打开客服会话
        wx.showModal({
          title: '联系客服',
          content: '客服电话: 400-888-8888\n服务时间: 9:00-21:00',
          showCancel: false
        })
        break
      case 5:
        wx.navigateTo({ url: '/pages/settings/settings' })
        break
      case 6:
        wx.showModal({
          title: '帮助中心',
          content: '常见问题：\n1. 如何使用优惠券？\n2. 订单如何取消？\n3. 积分如何获取？\n\n如有其他问题请联系客服',
          showCancel: false
        })
        break
    }
  },

  // 查看会员权益
  onViewBenefits() {
    wx.showModal({
      title: '会员权益',
      content: '黄金会员专享权益：\n✓ 生日双倍积分\n✓ 专属优惠券\n✓ 优先取餐\n✓ 免费升杯券/月',
      showCancel: false
    })
  },

  // 签到
  onCheckIn() {
    wx.showToast({
      title: '签到成功 +10积分',
      icon: 'success'
    })
    
    // 更新积分
    if (this.data.userInfo) {
      const userInfo = { ...this.data.userInfo }
      userInfo.points += 10
      this.setData({ userInfo })
    }
  },

  // 分享
  onShareAppMessage() {
    return {
      title: 'Coffee Bean - 品味每一杯的温度',
      path: '/pages/home/home'
    }
  }
})
