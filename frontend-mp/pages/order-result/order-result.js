/**
 * 订单结果页面
 * @description 显示订单成功、取餐码/配送信息
 */
Page({
  data: {
    orderNo: '',
    pickupCode: '',
    total: 0,
    type: 'self', // self-自取, delivery-外送
    storeName: '', // 自取门店名
    address: '', // 配送地址
    phone: '', // 收货电话
    name: '', // 收货人
    estimateTime: '' // 预计时间
  },

  onLoad(options) {
    const type = options.type || 'self'
    const now = new Date()
    let estimateTime = ''
    
    if (type === 'self') {
      // 到店自取约15分钟
      now.setMinutes(now.getMinutes() + 15)
      estimateTime = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`
    } else {
      // 外卖配送约30分钟
      now.setMinutes(now.getMinutes() + 30)
      estimateTime = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`
    }
    
    this.setData({
      orderNo: options.orderNo || '',
      pickupCode: options.pickupCode || '',
      total: options.total || 0,
      type: type,
      storeName: decodeURIComponent(options.storeName || ''),
      address: decodeURIComponent(options.address || ''),
      phone: options.phone || '',
      name: options.name || '',
      estimateTime: estimateTime
    })
  },

  // 查看订单
  onViewOrder() {
    wx.switchTab({
      url: '/pages/orders/orders'
    })
  },

  // 返回首页
  onGoHome() {
    wx.switchTab({
      url: '/pages/home/home'
    })
  },

  // 继续点单
  onContinueOrder() {
    wx.switchTab({
      url: '/pages/order/order'
    })
  },

  // 复制取餐码
  onCopyCode() {
    wx.setClipboardData({
      data: this.data.pickupCode,
      success: () => {
        wx.showToast({
          title: '已复制取餐码',
          icon: 'success'
        })
      }
    })
  },

  // 拨打电话
  onCallStore() {
    wx.makePhoneCall({
      phoneNumber: '400-800-8888'
    })
  }
})
