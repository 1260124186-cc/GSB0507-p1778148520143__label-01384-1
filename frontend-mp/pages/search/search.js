// pages/search/search.js
const store = require('../../utils/store')

Page({
  data: {
    keyword: '',
    searchResults: [],
    hotKeywords: ['拿铁', '美式', '生椰', '卡布奇诺', '抹茶'],
    historyKeywords: [],
    showResult: false
  },

  onLoad() {
    // 获取搜索历史
    const history = wx.getStorageSync('searchHistory') || []
    this.setData({ historyKeywords: history })
  },

  // 输入关键词
  onInput(e) {
    this.setData({ keyword: e.detail.value })
  },

  // 执行搜索
  onSearch() {
    const keyword = this.data.keyword.trim()
    if (!keyword) return
    
    // 保存搜索历史
    this.saveHistory(keyword)
    
    // 搜索商品
    const results = store.products.filter(p => 
      p.name.includes(keyword) || 
      p.nameEn.toLowerCase().includes(keyword.toLowerCase()) ||
      p.description.includes(keyword)
    )
    
    this.setData({
      searchResults: results,
      showResult: true
    })
  },

  // 保存搜索历史
  saveHistory(keyword) {
    let history = this.data.historyKeywords.filter(k => k !== keyword)
    history.unshift(keyword)
    history = history.slice(0, 10)
    
    this.setData({ historyKeywords: history })
    wx.setStorageSync('searchHistory', history)
  },

  // 点击热门/历史关键词
  onKeywordTap(e) {
    const keyword = e.currentTarget.dataset.keyword
    this.setData({ keyword })
    this.onSearch()
  },

  // 清空搜索历史
  onClearHistory() {
    this.setData({ historyKeywords: [] })
    wx.removeStorageSync('searchHistory')
  },

  // 点击搜索结果
  onProductTap(e) {
    const { id } = e.currentTarget.dataset
    // 跳转到点单页
    wx.switchTab({
      url: '/pages/order/order'
    })
  },

  // 清空搜索
  onClear() {
    this.setData({
      keyword: '',
      showResult: false,
      searchResults: []
    })
  },

  // 返回
  onBack() {
    wx.navigateBack()
  }
})
