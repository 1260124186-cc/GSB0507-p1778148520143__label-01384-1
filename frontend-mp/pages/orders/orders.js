// pages/orders/orders.js
const app = getApp()
const store = require('../../utils/store')
const util = require('../../utils/util')

Page({
  data: {
    // Tab切换
    tabs: [
      { id: -1, name: '全部' },
      { id: 0, name: '待付款' },
      { id: 2, name: '制作中' },
      { id: 3, name: '待取餐' },
      { id: 4, name: '已完成' }
    ],
    currentTab: -1,
    
    // 订单列表
    orders: [],
    filteredOrders: [],
    
    // 页面状态
    loading: true,
    isEmpty: false
  },

  onLoad() {
    this.loadOrders()
  },

  onShow() {
    // 刷新订单列表
    this.loadOrders()
  },

  onPullDownRefresh() {
    this.loadOrders().then(() => {
      wx.stopPullDownRefresh()
    })
  },

  // 加载订单
  async loadOrders() {
    this.setData({ loading: true })
    
    try {
      await this.delay(300)
      
      // 使用模拟数据
      const orders = store.orders.map(order => ({
        ...order,
        statusText: util.getOrderStatusText(order.status),
        statusColor: util.getOrderStatusColor(order.status),
        itemCount: order.items.reduce((sum, item) => sum + item.quantity, 0)
      }))
      
      this.setData({
        orders,
        loading: false
      })
      
      this.filterOrders()
    } catch (error) {
      console.error('加载订单失败', error)
      app.showToast('加载失败')
      this.setData({ loading: false })
    }
  },

  delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms))
  },

  // Tab切换
  onTabChange(e) {
    const { id } = e.currentTarget.dataset
    if (id === this.data.currentTab) return
    
    this.setData({ currentTab: id })
    this.filterOrders()
  },

  // 筛选订单
  filterOrders() {
    const { orders, currentTab } = this.data
    
    let filteredOrders
    if (currentTab === -1) {
      filteredOrders = orders
    } else {
      filteredOrders = orders.filter(order => order.status === currentTab)
    }
    
    this.setData({
      filteredOrders,
      isEmpty: filteredOrders.length === 0
    })
  },

  // 点击订单
  onOrderTap(e) {
    const { id } = e.currentTarget.dataset
    const order = this.data.orders.find(o => o.id === id)
    if (order) {
      const items = order.items.map(i => i.product.name + ' x' + i.quantity).join('\n')
      wx.showModal({
        title: '订单详情',
        content: `订单号: ${order.orderNo}\n门店: ${order.storeName}\n商品:\n${items}\n\n总价: ¥${order.totalPrice}\n状态: ${order.statusText}`,
        showCancel: false
      })
    }
  },

  // 再来一单
  onReorder(e) {
    const { id } = e.currentTarget.dataset
    const order = this.data.orders.find(o => o.id === id)
    
    if (order) {
      // 将订单商品加入购物车
      order.items.forEach(item => {
        app.addToCart(item.product, item.specs, item.quantity)
      })
      
      wx.showToast({
        title: '已加入购物车',
        icon: 'success',
        success: () => {
          setTimeout(() => {
            wx.switchTab({
              url: '/pages/order/order'
            })
          }, 1500)
        }
      })
    }
  },

  // 取消订单
  onCancelOrder(e) {
    const { id } = e.currentTarget.dataset
    
    wx.showModal({
      title: '提示',
      content: '确定要取消此订单吗？',
      success: (res) => {
        if (res.confirm) {
          // 更新订单状态
          const orderIndex = this.data.orders.findIndex(o => o.id === id)
          if (orderIndex > -1) {
            const orders = [...this.data.orders]
            orders[orderIndex].status = 5
            orders[orderIndex].statusText = '已取消'
            orders[orderIndex].statusColor = '#999999'
            
            this.setData({ orders })
            this.filterOrders()
            
            wx.showToast({
              title: '订单已取消',
              icon: 'success'
            })
          }
        }
      }
    })
  },

  // 去支付
  onPayOrder(e) {
    const { id } = e.currentTarget.dataset
    
    wx.showModal({
      title: '确认支付',
      content: '确定支付此订单？',
      success: (res) => {
        if (res.confirm) {
          wx.showLoading({ title: '支付中...' })
          setTimeout(() => {
            wx.hideLoading()
            // 更新订单状态为待制作
            const orderIndex = this.data.orders.findIndex(o => o.id === id)
            if (orderIndex > -1) {
              const orders = [...this.data.orders]
              orders[orderIndex].status = 2
              orders[orderIndex].statusText = '制作中'
              orders[orderIndex].statusColor = '#722ED1'
              
              this.setData({ orders })
              this.filterOrders()
              
              wx.showToast({
                title: '支付成功',
                icon: 'success'
              })
            }
          }, 1500)
        }
      }
    })
  },

  // 确认收货
  onConfirmReceive(e) {
    const { id } = e.currentTarget.dataset
    
    wx.showModal({
      title: '提示',
      content: '确认已取餐？',
      success: (res) => {
        if (res.confirm) {
          const orderIndex = this.data.orders.findIndex(o => o.id === id)
          if (orderIndex > -1) {
            const orders = [...this.data.orders]
            orders[orderIndex].status = 4
            orders[orderIndex].statusText = '已完成'
            orders[orderIndex].statusColor = '#999999'
            
            this.setData({ orders })
            this.filterOrders()
            
            wx.showToast({
              title: '取餐成功',
              icon: 'success'
            })
          }
        }
      }
    })
  },

  // 去点单
  goToOrder() {
    wx.switchTab({
      url: '/pages/order/order'
    })
  },

  // 分享
  onShareAppMessage() {
    return {
      title: 'Coffee Bean - 品味每一杯的温度',
      path: '/pages/home/home'
    }
  }
})
