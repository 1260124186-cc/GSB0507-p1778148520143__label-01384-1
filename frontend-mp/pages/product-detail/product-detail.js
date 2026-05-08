/**
 * 商品详情页
 * @description 展示商品详细信息，支持规格选择和加入购物车
 */
const app = getApp()
const store = require('../../utils/store')

Page({
  data: {
    // 商品信息
    product: null,
    // 当前图片索引
    currentImageIndex: 0,
    // 规格选择
    selectedSpecs: [],
    specPrice: 0,
    quantity: 1,
    // 是否收藏
    isFavorite: false,
    // 购物车数量
    cartCount: 0,
    // 加入购物车动画
    showCartAnimation: false,
    animationData: {}
  },

  onLoad(options) {
    const { id } = options
    if (id) {
      this.loadProduct(parseInt(id))
    }
  },

  onShow() {
    this.updateCartCount()
  },

  /**
   * 加载商品详情
   * @param {number} id 商品ID
   */
  loadProduct(id) {
    const product = store.products.find(p => p.id === id)
    
    if (!product) {
      wx.showToast({
        title: '商品不存在',
        icon: 'none',
        complete: () => {
          setTimeout(() => wx.navigateBack(), 1500)
        }
      })
      return
    }

    // 初始化规格选择
    const selectedSpecs = product.specs ? product.specs.map(spec => ({
      name: spec.name,
      value: spec.options[0],
      index: 0
    })) : []

    const specPrice = this.calculateSpecPrice(product, selectedSpecs)

    this.setData({
      product,
      selectedSpecs,
      specPrice
    })

    // 设置导航栏标题
    wx.setNavigationBarTitle({
      title: product.name
    })
  },

  /**
   * 更新购物车数量
   */
  updateCartCount() {
    this.setData({
      cartCount: app.getCartCount()
    })
  },

  /**
   * 图片切换
   */
  onImageChange(e) {
    this.setData({
      currentImageIndex: e.detail.current
    })
  },

  /**
   * 预览图片
   */
  onPreviewImage() {
    const { product } = this.data
    wx.previewImage({
      current: product.image,
      urls: [product.image]
    })
  },

  /**
   * 选择规格
   */
  onSpecSelect(e) {
    const { specIndex, optionIndex } = e.currentTarget.dataset
    const { product, selectedSpecs } = this.data

    const spec = product.specs[specIndex]
    selectedSpecs[specIndex] = {
      name: spec.name,
      value: spec.options[optionIndex],
      index: optionIndex
    }

    const specPrice = this.calculateSpecPrice(product, selectedSpecs)

    this.setData({
      selectedSpecs,
      specPrice
    })
  },

  /**
   * 计算规格价格
   */
  calculateSpecPrice(product, selectedSpecs) {
    let extraPrice = 0
    selectedSpecs.forEach((selected, index) => {
      const spec = product.specs[index]
      if (spec && spec.prices && spec.prices[selected.index]) {
        extraPrice += spec.prices[selected.index]
      }
    })
    return extraPrice
  },

  /**
   * 减少数量
   */
  onQuantityMinus() {
    if (this.data.quantity > 1) {
      this.setData({ quantity: this.data.quantity - 1 })
    }
  },

  /**
   * 增加数量
   */
  onQuantityPlus() {
    if (this.data.quantity < 99) {
      this.setData({ quantity: this.data.quantity + 1 })
    }
  },

  /**
   * 切换收藏
   */
  onToggleFavorite() {
    const isFavorite = !this.data.isFavorite
    this.setData({ isFavorite })
    
    wx.showToast({
      title: isFavorite ? '已收藏' : '已取消收藏',
      icon: 'success'
    })
  },

  /**
   * 加入购物车（带动画）
   */
  onAddToCart() {
    const { product, selectedSpecs, quantity } = this.data

    const specs = selectedSpecs.map(s => ({
      name: s.name,
      value: s.value
    }))

    // 执行加入购物车动画
    this.playCartAnimation()

    // 添加到购物车
    app.addToCart(product, specs, quantity)
    this.updateCartCount()

    wx.showToast({
      title: '已加入购物车',
      icon: 'success'
    })
  },

  /**
   * 播放加入购物车动画
   */
  playCartAnimation() {
    // 创建动画
    const animation = wx.createAnimation({
      duration: 500,
      timingFunction: 'ease-out'
    })

    this.setData({ showCartAnimation: true })

    animation.translateX(100).translateY(300).scale(0.3).opacity(0).step()

    setTimeout(() => {
      this.setData({
        animationData: animation.export(),
      })
    }, 50)

    setTimeout(() => {
      this.setData({
        showCartAnimation: false,
        animationData: {}
      })
    }, 600)
  },

  /**
   * 立即购买
   */
  onBuyNow() {
    const { product, selectedSpecs, quantity } = this.data

    const specs = selectedSpecs.map(s => ({
      name: s.name,
      value: s.value
    }))

    // 清空购物车并添加当前商品
    app.clearCart()
    app.addToCart(product, specs, quantity)

    wx.navigateTo({
      url: '/pages/checkout/checkout'
    })
  },

  /**
   * 跳转购物车
   */
  onGoToCart() {
    wx.switchTab({
      url: '/pages/order/order'
    })
  },

  /**
   * 分享
   */
  onShareAppMessage() {
    const { product } = this.data
    return {
      title: `${product.name} - Coffee Bean`,
      path: `/pages/product-detail/product-detail?id=${product.id}`,
      imageUrl: product.image
    }
  }
})
