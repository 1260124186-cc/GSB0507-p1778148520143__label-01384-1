// pages/store-select/store-select.js
const app = getApp()
const store = require('../../utils/store')
const util = require('../../utils/util')

Page({
  data: {
    stores: [],
    currentStoreId: null
  },

  onLoad() {
    const stores = store.stores.map(s => ({
      ...s,
      distanceText: util.formatDistance(s.distance)
    }))
    
    const currentStore = app.globalData.currentStore
    
    this.setData({
      stores,
      currentStoreId: currentStore ? currentStore.id : null
    })
  },

  // 选择门店
  onSelectStore(e) {
    const { id } = e.currentTarget.dataset
    const selectedStore = this.data.stores.find(s => s.id === id)
    
    if (selectedStore) {
      app.globalData.currentStore = selectedStore
      
      wx.showToast({
        title: '已选择门店',
        icon: 'success',
        success: () => {
          setTimeout(() => {
            wx.navigateBack()
          }, 1000)
        }
      })
    }
  },

  // 拨打电话
  onCallStore(e) {
    const { phone } = e.currentTarget.dataset
    wx.makePhoneCall({
      phoneNumber: phone,
      fail: () => {}
    })
  }
})
