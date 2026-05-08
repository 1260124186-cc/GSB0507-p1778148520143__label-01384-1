// pages/home/home.js
const app = getApp()
const store = require('../../utils/store')

Page({
  data: {
    // 轮播图
    banners: [],
    currentBanner: 0,
    
    // 快捷入口
    quickEntries: [
      { id: 1, icon: '🆕', name: '新品上市', badge: 'NEW' },
      { id: 2, icon: '🎁', name: '限时优惠', badge: 'HOT' },
      { id: 3, icon: '👑', name: '会员专享', badge: '' },
      { id: 4, icon: '🎫', name: '我的卡券', badge: '5' }
    ],
    
    // 推荐商品
    recommendProducts: [],
    
    // 当季特饮
    seasonProducts: [],
    
    // 搜索关键词
    searchKeyword: '',
    
    // 页面状态
    loading: true,
    
    // 当前门店
    currentStore: null
  },

  onLoad() {
    this.loadData()
  },

  onShow() {
    // 更新门店信息
    this.setData({
      currentStore: app.globalData.currentStore
    })
  },

  onPullDownRefresh() {
    this.loadData().then(() => {
      wx.stopPullDownRefresh()
    })
  },

  // 加载数据
  async loadData() {
    this.setData({ loading: true })
    
    try {
      // 模拟网络延迟
      await this.delay(300)
      
      // 加载轮播图
      const banners = store.banners
      
      // 加载推荐商品（热门商品）
      const recommendProducts = store.products.filter(p => p.isHot).slice(0, 6)
      
      // 加载当季特饮（新品）
      const seasonProducts = store.products.filter(p => p.isNew || p.categoryId === 2).slice(0, 4)
      
      this.setData({
        banners,
        recommendProducts,
        seasonProducts,
        currentStore: app.globalData.currentStore,
        loading: false
      })
    } catch (error) {
      console.error('加载数据失败', error)
      app.showToast('加载失败，请重试')
      this.setData({ loading: false })
    }
  },

  // 延迟函数
  delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms))
  },

  // 轮播图切换
  onBannerChange(e) {
    this.setData({
      currentBanner: e.detail.current
    })
  },

  // 点击轮播图
  onBannerTap(e) {
    const { index } = e.currentTarget.dataset
    const banner = this.data.banners[index]
    console.log('点击轮播图', banner)
    // 可以跳转到对应页面
  },

  // 点击搜索框
  onSearchTap() {
    wx.navigateTo({
      url: '/pages/search/search'
    })
  },

  // 点击快捷入口
  onQuickEntryTap(e) {
    const { id } = e.currentTarget.dataset
    
    switch (id) {
      case 1: // 新品上市
        wx.switchTab({ url: '/pages/order/order' })
        break
      case 2: // 限时优惠
        wx.navigateTo({ url: '/pages/coupon/coupon' })
        break
      case 3: // 会员专享
        wx.switchTab({ url: '/pages/mine/mine' })
        break
      case 4: // 我的卡券
        wx.navigateTo({ url: '/pages/coupon/coupon' })
        break
    }
  },

  // 点击商品
  onProductTap(e) {
    const { id } = e.currentTarget.dataset
    wx.navigateTo({
      url: `/pages/product-detail/product-detail?id=${id}`
    })
  },

  // 添加到购物车
  onAddToCart(e) {
    const { id } = e.currentTarget.dataset
    const product = store.products.find(p => p.id === id)
    
    if (product) {
      // 使用默认规格添加到购物车
      const defaultSpecs = product.specs.map(spec => ({
        name: spec.name,
        value: spec.options[0]
      }))
      
      app.addToCart(product, defaultSpecs, 1)
      
      wx.showToast({
        title: '已加入购物车',
        icon: 'success'
      })
    }
  },

  // 点击门店选择
  onStoreTap() {
    wx.navigateTo({
      url: '/pages/store-select/store-select'
    })
  },

  // 查看全部推荐
  onViewAllRecommend() {
    wx.switchTab({
      url: '/pages/order/order'
    })
  },

  // 查看全部当季特饮
  onViewAllSeason() {
    wx.switchTab({
      url: '/pages/order/order'
    })
  },

  // 分享
  onShareAppMessage() {
    return {
      title: 'Coffee Bean - 品味每一杯的温度',
      path: '/pages/home/home',
      imageUrl: this.data.banners[0]?.image || ''
    }
  }
})
