/**
 * 结算页面
 * @description 确认订单、选择取餐方式/配送地址、提交订单
 */
const app = getApp()
const util = require('../../utils/util')

Page({
  data: {
    cart: [],
    currentStore: null,
    totalPrice: 0,
    itemCount: 0,
    deliveryFee: 0, // 配送费
    
    // 取餐方式
    pickupType: 'self', // self-自取, delivery-外送
    
    // 配送地址
    selectedAddress: null,
    
    // 备注
    remark: '',
    
    // 支付方式
    paymentMethod: 'wechat',
    
    // 提交中
    submitting: false
  },

  onLoad() {
    this.loadData()
  },

  onShow() {
    // 检查是否有选中的地址（从地址页返回）
    const selectedAddress = wx.getStorageSync('selectedAddress')
    if (selectedAddress) {
      this.setData({ selectedAddress })
      this.calculateDeliveryFee()
    }
  },

  loadData() {
    const cart = app.globalData.cart
    const currentStore = app.globalData.currentStore
    const totalPrice = app.getCartTotal()
    const itemCount = app.getCartCount()
    
    if (itemCount === 0) {
      wx.showToast({
        title: '购物车为空',
        icon: 'none',
        success: () => {
          setTimeout(() => {
            wx.navigateBack()
          }, 1500)
        }
      })
      return
    }
    
    // 获取默认地址
    const defaultAddress = this.getDefaultAddress()
    
    this.setData({
      cart,
      currentStore,
      totalPrice,
      itemCount,
      selectedAddress: defaultAddress
    })
  },

  // 获取默认地址
  getDefaultAddress() {
    // 模拟默认地址
    return {
      id: 1,
      name: '张三',
      phone: '138****8888',
      address: '广东省深圳市南山区科技园南区科苑路8号',
      isDefault: true
    }
  },

  // 选择取餐方式
  onPickupTypeChange(e) {
    const type = e.currentTarget.dataset.type
    this.setData({ pickupType: type })
    
    if (type === 'delivery') {
      this.calculateDeliveryFee()
    } else {
      this.setData({ deliveryFee: 0 })
    }
  },

  // 计算配送费
  calculateDeliveryFee() {
    // 模拟配送费计算（满30免配送费）
    const { totalPrice } = this.data
    const deliveryFee = totalPrice >= 30 ? 0 : 5
    this.setData({ deliveryFee })
  },

  // 选择地址
  onSelectAddress() {
    wx.navigateTo({
      url: '/pages/address/address?select=true'
    })
  },

  // 输入备注
  onRemarkInput(e) {
    this.setData({
      remark: e.detail.value
    })
  },

  // 选择支付方式
  onPaymentChange(e) {
    this.setData({
      paymentMethod: e.currentTarget.dataset.method
    })
  },

  // 修改商品数量
  onItemMinus(e) {
    const { key } = e.currentTarget.dataset
    const item = this.data.cart.find(i => i.cartKey === key)
    if (item) {
      app.updateCartQuantity(key, item.quantity - 1)
      this.loadData()
      if (this.data.pickupType === 'delivery') {
        this.calculateDeliveryFee()
      }
    }
  },

  onItemPlus(e) {
    const { key } = e.currentTarget.dataset
    const item = this.data.cart.find(i => i.cartKey === key)
    if (item && item.quantity < 99) {
      app.updateCartQuantity(key, item.quantity + 1)
      this.loadData()
      if (this.data.pickupType === 'delivery') {
        this.calculateDeliveryFee()
      }
    }
  },

  // 提交订单
  onSubmitOrder() {
    const { submitting, pickupType, selectedAddress } = this.data
    
    if (submitting) return
    
    // 外卖配送需要地址
    if (pickupType === 'delivery' && !selectedAddress) {
      wx.showToast({
        title: '请选择配送地址',
        icon: 'none'
      })
      return
    }
    
    this.setData({ submitting: true })
    
    // 模拟下单
    wx.showLoading({ title: '提交订单中...' })
    
    setTimeout(() => {
      wx.hideLoading()
      
      // 生成订单号
      const orderNo = util.generateOrderNo()
      const pickupCode = 'A' + Math.floor(Math.random() * 900 + 100)
      const finalTotal = this.data.totalPrice + this.data.deliveryFee
      
      // 清空购物车
      app.clearCart()
      
      // 清除选中地址缓存
      wx.removeStorageSync('selectedAddress')
      
      // 构建跳转参数
      let url = `/pages/order-result/order-result?orderNo=${orderNo}&total=${finalTotal}&type=${pickupType}`
      
      if (pickupType === 'self') {
        url += `&pickupCode=${pickupCode}&storeName=${encodeURIComponent(this.data.currentStore.name)}`
      } else {
        url += `&address=${encodeURIComponent(selectedAddress.address)}&phone=${selectedAddress.phone}&name=${selectedAddress.name}`
      }
      
      // 跳转到订单成功页
      wx.redirectTo({ url })
      
      this.setData({ submitting: false })
    }, 1500)
  },

  // 返回修改
  onGoBack() {
    wx.navigateBack()
  }
})
