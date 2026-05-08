// pages/coupon/coupon.js
Page({
  data: {
    currentTab: 0,
    tabs: ['可使用', '已使用', '已过期'],
    coupons: [
      {
        id: 1,
        name: '满30减5',
        discount: 5,
        isAmount: true,
        condition: '满30元可用',
        validTime: '2024-12-31',
        status: 0
      },
      {
        id: 2,
        name: '新人专享8折',
        discount: '8折',
        isAmount: false,
        condition: '无门槛',
        validTime: '2024-12-15',
        status: 0
      },
      {
        id: 3,
        name: '满50减10',
        discount: 10,
        isAmount: true,
        condition: '满50元可用',
        validTime: '2024-12-31',
        status: 0
      },
      {
        id: 4,
        name: '周末特惠',
        discount: 8,
        isAmount: true,
        condition: '仅周末可用',
        validTime: '2024-11-30',
        status: 0
      },
      {
        id: 5,
        name: '生日专享',
        discount: 15,
        isAmount: true,
        condition: '生日当天可用',
        validTime: '2024-06-15',
        status: 0
      }
    ],
    filteredCoupons: []
  },

  onLoad() {
    this.filterCoupons()
  },

  onTabChange(e) {
    const index = e.currentTarget.dataset.index
    this.setData({ currentTab: index })
    this.filterCoupons()
  },

  filterCoupons() {
    const { coupons, currentTab } = this.data
    const filtered = coupons.filter(c => c.status === currentTab)
    this.setData({ filteredCoupons: filtered })
  },

  onUseCoupon(e) {
    wx.switchTab({
      url: '/pages/order/order'
    })
  }
})
