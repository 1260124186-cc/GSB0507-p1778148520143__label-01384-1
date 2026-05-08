// pages/order/order.js
const app = getApp()
const store = require('../../utils/store')

Page({
  data: {
    // 分类数据
    categories: [],
    currentCategoryId: 1,
    
    // 商品数据
    products: [],
    filteredProducts: [],
    
    // 购物车
    cart: [],
    cartCount: 0,
    cartTotal: 0,
    showCart: false,
    
    // 规格选择弹窗
    showSpecModal: false,
    currentProduct: null,
    selectedSpecs: [],
    specPrice: 0,
    quantity: 1,
    
    // 门店信息
    currentStore: null,
    
    // 页面状态
    loading: true,
    
    // 滚动相关
    scrollTop: 0,
    categoryScrollTop: 0
  },

  onLoad() {
    this.loadData()
  },

  onShow() {
    // 同步购物车数据
    this.syncCart()
    // 更新门店
    this.setData({
      currentStore: app.globalData.currentStore
    })
  },

  // 加载数据
  async loadData() {
    this.setData({ loading: true })
    
    try {
      await this.delay(200)
      
      const categories = store.categories
      const products = store.products
      
      // 按分类筛选
      const filteredProducts = products.filter(p => p.categoryId === this.data.currentCategoryId)
      
      this.setData({
        categories,
        products,
        filteredProducts,
        currentStore: app.globalData.currentStore,
        loading: false
      })
      
      this.syncCart()
    } catch (error) {
      console.error('加载数据失败', error)
      app.showToast('加载失败')
      this.setData({ loading: false })
    }
  },

  delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms))
  },

  // 同步购物车数据
  syncCart() {
    const cart = app.globalData.cart
    const cartCount = app.getCartCount()
    const cartTotal = app.getCartTotal()
    
    this.setData({
      cart,
      cartCount,
      cartTotal
    })
  },

  // 切换分类
  onCategoryTap(e) {
    const { id } = e.currentTarget.dataset
    if (id === this.data.currentCategoryId) return
    
    const filteredProducts = this.data.products.filter(p => p.categoryId === id)
    
    this.setData({
      currentCategoryId: id,
      filteredProducts,
      scrollTop: 0
    })
  },

  // 点击商品
  onProductTap(e) {
    const { id } = e.currentTarget.dataset
    const product = this.data.products.find(p => p.id === id)
    
    if (product) {
      this.openSpecModal(product)
    }
  },

  // 快速添加（默认规格）
  onQuickAdd(e) {
    const { id } = e.currentTarget.dataset
    const product = this.data.products.find(p => p.id === id)
    
    if (product) {
      if (product.specs && product.specs.length > 0) {
        // 有规格，打开选择弹窗
        this.openSpecModal(product)
      } else {
        // 无规格，直接添加
        app.addToCart(product, [], 1)
        this.syncCart()
        wx.showToast({
          title: '已加入购物车',
          icon: 'success'
        })
      }
    }
  },

  // 打开规格选择弹窗
  openSpecModal(product) {
    // 初始化默认选择
    const selectedSpecs = product.specs.map(spec => ({
      name: spec.name,
      value: spec.options[0],
      index: 0
    }))
    
    // 计算额外价格
    const specPrice = this.calculateSpecPrice(product, selectedSpecs)
    
    this.setData({
      showSpecModal: true,
      currentProduct: product,
      selectedSpecs,
      specPrice,
      quantity: 1
    })
  },

  // 关闭规格弹窗
  closeSpecModal() {
    this.setData({
      showSpecModal: false,
      currentProduct: null
    })
  },

  // 阻止事件冒泡
  preventBubble() {
    // 空函数，仅用于阻止冒泡
  },

  // 选择规格
  onSpecSelect(e) {
    const { specIndex, optionIndex } = e.currentTarget.dataset
    const { currentProduct, selectedSpecs } = this.data
    
    const spec = currentProduct.specs[specIndex]
    selectedSpecs[specIndex] = {
      name: spec.name,
      value: spec.options[optionIndex],
      index: optionIndex
    }
    
    // 重新计算价格
    const specPrice = this.calculateSpecPrice(currentProduct, selectedSpecs)
    
    this.setData({
      selectedSpecs,
      specPrice
    })
  },

  // 计算规格额外价格
  calculateSpecPrice(product, selectedSpecs) {
    let extraPrice = 0
    
    selectedSpecs.forEach((selected, index) => {
      const spec = product.specs[index]
      if (spec.prices && spec.prices[selected.index]) {
        extraPrice += spec.prices[selected.index]
      }
    })
    
    return extraPrice
  },

  // 减少数量
  onQuantityMinus() {
    if (this.data.quantity > 1) {
      this.setData({
        quantity: this.data.quantity - 1
      })
    }
  },

  // 增加数量
  onQuantityPlus() {
    if (this.data.quantity < 99) {
      this.setData({
        quantity: this.data.quantity + 1
      })
    }
  },

  // 确认添加到购物车
  onConfirmAdd() {
    const { currentProduct, selectedSpecs, quantity } = this.data
    
    const specs = selectedSpecs.map(s => ({
      name: s.name,
      value: s.value
    }))
    
    app.addToCart(currentProduct, specs, quantity)
    this.syncCart()
    this.closeSpecModal()
    
    wx.showToast({
      title: '已加入购物车',
      icon: 'success'
    })
  },

  // 显示/隐藏购物车
  toggleCart() {
    if (this.data.cartCount === 0) return
    
    this.setData({
      showCart: !this.data.showCart
    })
  },

  // 关闭购物车
  closeCart() {
    this.setData({
      showCart: false
    })
  },

  // 修改购物车商品数量
  onCartItemMinus(e) {
    const { key } = e.currentTarget.dataset
    const item = this.data.cart.find(i => i.cartKey === key)
    
    if (item) {
      app.updateCartQuantity(key, item.quantity - 1)
      this.syncCart()
      
      // 如果购物车空了，关闭弹窗
      if (app.getCartCount() === 0) {
        this.setData({ showCart: false })
      }
    }
  },

  onCartItemPlus(e) {
    const { key } = e.currentTarget.dataset
    const item = this.data.cart.find(i => i.cartKey === key)
    
    if (item && item.quantity < 99) {
      app.updateCartQuantity(key, item.quantity + 1)
      this.syncCart()
    }
  },

  // 清空购物车
  onClearCart() {
    wx.showModal({
      title: '提示',
      content: '确定清空购物车吗？',
      success: (res) => {
        if (res.confirm) {
          app.clearCart()
          this.syncCart()
          this.setData({ showCart: false })
        }
      }
    })
  },

  // 去结算
  onCheckout() {
    if (this.data.cartCount === 0) return
    
    wx.navigateTo({
      url: '/pages/checkout/checkout'
    })
  },

  // 门店选择
  onStoreTap() {
    wx.navigateTo({
      url: '/pages/store-select/store-select'
    })
  },

  // 分享
  onShareAppMessage() {
    return {
      title: 'Coffee Bean - 品味每一杯的温度',
      path: '/pages/order/order'
    }
  }
})
