/**
 * Coffee Bean 小程序入口文件
 * @description 全局配置、状态管理、购物车逻辑
 * @author Coffee Bean Team
 * @version 1.0.0
 */

App({
  /**
   * 全局数据
   */
  globalData: {
    // 用户信息
    userInfo: null,
    // 登录状态
    isLogin: false,
    // 购物车数据
    cart: [],
    // 当前选择的门店
    currentStore: {
      id: 1,
      name: '咖啡豆·万象城店',
      address: '深圳市南山区万象城L1层',
      distance: '1.2km'
    },
    // 系统信息
    systemInfo: null,
    // 状态栏高度
    statusBarHeight: 0,
    // 导航栏高度
    navBarHeight: 44,
    // 底部安全区域高度
    safeAreaBottom: 0
  },

  /**
   * 小程序启动时执行
   */
  onLaunch() {
    // 获取系统信息
    this.getSystemInfo()
    
    // 检查登录状态
    this.checkLoginStatus()
    
    // 初始化购物车
    this.initCart()
    
    // 检查更新
    this.checkUpdate()
    
    console.log('☕ Coffee Bean 小程序启动成功')
  },

  /**
   * 获取系统信息
   * @description 获取设备信息、状态栏高度等
   */
  getSystemInfo() {
    try {
      const systemInfo = wx.getSystemInfoSync()
      this.globalData.systemInfo = systemInfo
      this.globalData.statusBarHeight = systemInfo.statusBarHeight || 20
      this.globalData.navBarHeight = systemInfo.platform === 'ios' ? 44 : 48
      this.globalData.safeAreaBottom = systemInfo.safeArea ? 
        (systemInfo.screenHeight - systemInfo.safeArea.bottom) : 0
    } catch (e) {
      console.error('[App] 获取系统信息失败:', e)
    }
  },

  /**
   * 检查登录状态
   * @description 从本地存储恢复登录状态
   */
  checkLoginStatus() {
    try {
      const token = wx.getStorageSync('token')
      const userInfo = wx.getStorageSync('userInfo')
      
      if (token && userInfo) {
        this.globalData.isLogin = true
        this.globalData.userInfo = userInfo
        console.log('[App] 用户已登录:', userInfo.nickname)
      }
    } catch (e) {
      console.error('[App] 检查登录状态失败:', e)
    }
  },

  /**
   * 初始化购物车
   * @description 从本地存储恢复购物车数据
   */
  initCart() {
    try {
      const cart = wx.getStorageSync('cart')
      if (cart && Array.isArray(cart)) {
        this.globalData.cart = cart
        console.log('[App] 购物车已恢复, 商品数:', this.getCartCount())
      }
    } catch (e) {
      console.error('[App] 初始化购物车失败:', e)
      this.globalData.cart = []
    }
  },

  /**
   * 检查小程序更新
   * @description 检查是否有新版本，提示用户更新
   */
  checkUpdate() {
    if (!wx.canIUse('getUpdateManager')) return
    
    const updateManager = wx.getUpdateManager()
    
    updateManager.onCheckForUpdate((res) => {
      if (res.hasUpdate) {
        console.log('[App] 检测到新版本')
      }
    })
    
    updateManager.onUpdateReady(() => {
      wx.showModal({
        title: '更新提示',
        content: '新版本已准备好，是否重启应用？',
        success: (res) => {
          if (res.confirm) {
            updateManager.applyUpdate()
          }
        }
      })
    })
    
    updateManager.onUpdateFailed(() => {
      console.log('[App] 更新失败，请删除小程序后重新搜索打开')
    })
  },

  /**
   * 添加商品到购物车
   * @param {Object} product 商品信息
   * @param {Array} specs 选择的规格
   * @param {number} quantity 数量
   * @returns {Array} 更新后的购物车
   */
  addToCart(product, specs = [], quantity = 1) {
    if (!product || !product.id) {
      console.error('[Cart] 添加失败: 商品信息无效')
      return this.globalData.cart
    }
    
    const cart = this.globalData.cart
    const specKey = specs.map(s => `${s.name}:${s.value}`).join('|')
    const cartKey = `${product.id}_${specKey}`
    
    const existIndex = cart.findIndex(item => item.cartKey === cartKey)
    
    if (existIndex > -1) {
      // 已存在，增加数量
      cart[existIndex].quantity += quantity
      console.log('[Cart] 更新商品数量:', product.name, cart[existIndex].quantity)
    } else {
      // 不存在，添加新商品
      cart.push({
        cartKey,
        product,
        specs,
        quantity,
        checked: true,
        addTime: Date.now()
      })
      console.log('[Cart] 添加新商品:', product.name)
    }
    
    this.globalData.cart = cart
    this.saveCart()
    
    return cart
  },

  /**
   * 更新购物车商品数量
   * @param {string} cartKey 购物车商品标识
   * @param {number} quantity 新数量（0则删除）
   * @returns {Array} 更新后的购物车
   */
  updateCartQuantity(cartKey, quantity) {
    const cart = this.globalData.cart
    const index = cart.findIndex(item => item.cartKey === cartKey)
    
    if (index > -1) {
      if (quantity <= 0) {
        // 数量为0，删除商品
        const removed = cart.splice(index, 1)
        console.log('[Cart] 移除商品:', removed[0]?.product?.name)
      } else {
        // 更新数量
        cart[index].quantity = Math.min(quantity, 99) // 最大99
        console.log('[Cart] 更新数量:', cart[index].product.name, quantity)
      }
    }
    
    this.globalData.cart = cart
    this.saveCart()
    
    return cart
  },

  /**
   * 清空购物车
   */
  clearCart() {
    this.globalData.cart = []
    this.saveCart()
    console.log('[Cart] 购物车已清空')
  },

  /**
   * 保存购物车到本地存储
   */
  saveCart() {
    try {
      wx.setStorageSync('cart', this.globalData.cart)
    } catch (e) {
      console.error('[Cart] 保存失败:', e)
    }
  },

  /**
   * 获取购物车商品总数
   * @returns {number} 商品总数
   */
  getCartCount() {
    return this.globalData.cart.reduce((sum, item) => sum + item.quantity, 0)
  },

  /**
   * 获取购物车总价
   * @returns {number} 总价（元）
   */
  getCartTotal() {
    return this.globalData.cart
      .filter(item => item.checked)
      .reduce((sum, item) => sum + item.product.price * item.quantity, 0)
  },

  /**
   * 获取已选中的购物车商品
   * @returns {Array} 已选中的商品列表
   */
  getCheckedCartItems() {
    return this.globalData.cart.filter(item => item.checked)
  },

  /**
   * 显示全局提示
   * @param {string} title 提示文本
   * @param {string} icon 图标类型
   */
  showToast(title, icon = 'none') {
    wx.showToast({
      title,
      icon,
      duration: 2000
    })
  },

  /**
   * 显示加载中
   * @param {string} title 加载文本
   */
  showLoading(title = '加载中...') {
    wx.showLoading({
      title,
      mask: true
    })
  },

  /**
   * 隐藏加载
   */
  hideLoading() {
    wx.hideLoading()
  },

  /**
   * 检查是否需要登录
   * @param {boolean} redirect 是否跳转登录页
   * @returns {boolean} 是否已登录
   */
  checkLogin(redirect = true) {
    if (!this.globalData.isLogin) {
      if (redirect) {
        wx.navigateTo({
          url: '/pages/login/login'
        })
      }
      return false
    }
    return true
  },

  /**
   * 退出登录
   */
  logout() {
    this.globalData.userInfo = null
    this.globalData.isLogin = false
    
    try {
      wx.removeStorageSync('token')
      wx.removeStorageSync('userInfo')
    } catch (e) {
      console.error('[App] 退出登录失败:', e)
    }
    
    console.log('[App] 用户已退出登录')
  }
})
