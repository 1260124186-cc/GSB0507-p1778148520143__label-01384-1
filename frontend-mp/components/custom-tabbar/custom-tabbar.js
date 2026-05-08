// components/custom-tabbar/custom-tabbar.js
Component({
  properties: {
    selected: {
      type: Number,
      value: 0
    }
  },

  data: {
    color: '#999999',
    selectedColor: '#8B4513',
    list: [
      {
        pagePath: '/pages/home/home',
        text: '首页',
        icon: '🏠',
        iconSelected: '🏠'
      },
      {
        pagePath: '/pages/order/order',
        text: '点单',
        icon: '☕',
        iconSelected: '☕'
      },
      {
        pagePath: '/pages/orders/orders',
        text: '订单',
        icon: '📋',
        iconSelected: '📋'
      },
      {
        pagePath: '/pages/mine/mine',
        text: '我的',
        icon: '👤',
        iconSelected: '👤'
      }
    ]
  },

  methods: {
    switchTab(e) {
      const { index, path } = e.currentTarget.dataset
      if (this.data.selected === index) return
      
      wx.switchTab({
        url: path
      })
    }
  }
})
