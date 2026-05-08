/**
 * 登录页面
 * @description 用户登录/注册页面，支持微信授权登录
 */
const app = getApp()

Page({
  data: {
    // 登录方式
    loginType: 'wechat', // wechat | phone
    // 手机号登录
    phone: '',
    code: '',
    countdown: 0,
    // 用户协议
    agreed: false,
    // 加载状态
    loading: false
  },

  onLoad(options) {
    // 检查是否已登录
    if (app.globalData.isLogin) {
      this.navigateBack()
    }
  },

  /**
   * 切换登录方式
   */
  onSwitchLoginType(e) {
    const type = e.currentTarget.dataset.type
    this.setData({ loginType: type })
  },

  /**
   * 输入手机号
   */
  onPhoneInput(e) {
    this.setData({ phone: e.detail.value })
  },

  /**
   * 输入验证码
   */
  onCodeInput(e) {
    this.setData({ code: e.detail.value })
  },

  /**
   * 发送验证码
   */
  onSendCode() {
    const { phone, countdown } = this.data
    
    if (countdown > 0) return
    
    if (!phone || phone.length !== 11) {
      wx.showToast({
        title: '请输入正确的手机号',
        icon: 'none'
      })
      return
    }

    // 模拟发送验证码
    wx.showToast({
      title: '验证码已发送',
      icon: 'success'
    })

    // 开始倒计时
    this.setData({ countdown: 60 })
    this.startCountdown()
  },

  /**
   * 倒计时
   */
  startCountdown() {
    const timer = setInterval(() => {
      const countdown = this.data.countdown - 1
      if (countdown <= 0) {
        clearInterval(timer)
        this.setData({ countdown: 0 })
      } else {
        this.setData({ countdown })
      }
    }, 1000)
  },

  /**
   * 切换协议同意状态
   */
  onToggleAgreed() {
    this.setData({ agreed: !this.data.agreed })
  },

  /**
   * 微信一键登录
   */
  onWechatLogin() {
    if (!this.data.agreed) {
      wx.showToast({
        title: '请先同意用户协议',
        icon: 'none'
      })
      return
    }

    this.setData({ loading: true })

    // 获取用户信息
    wx.getUserProfile({
      desc: '用于完善会员资料',
      success: (res) => {
        console.log('获取用户信息成功', res)
        
        // 模拟登录成功
        const userInfo = {
          nickname: res.userInfo.nickName || '微信用户',
          avatar: res.userInfo.avatarUrl || '',
          phone: '',
          level: 1,
          points: 0,
          coupons: 3,
          balance: 0
        }

        // 保存用户信息
        app.globalData.userInfo = userInfo
        app.globalData.isLogin = true
        wx.setStorageSync('userInfo', userInfo)
        wx.setStorageSync('token', 'mock_token_' + Date.now())

        wx.showToast({
          title: '登录成功',
          icon: 'success',
          success: () => {
            setTimeout(() => {
              this.navigateBack()
            }, 1500)
          }
        })
      },
      fail: (err) => {
        console.log('用户拒绝授权', err)
        wx.showToast({
          title: '授权失败，请重试',
          icon: 'none'
        })
      },
      complete: () => {
        this.setData({ loading: false })
      }
    })
  },

  /**
   * 手机号登录
   */
  onPhoneLogin() {
    const { phone, code, agreed } = this.data

    if (!agreed) {
      wx.showToast({
        title: '请先同意用户协议',
        icon: 'none'
      })
      return
    }

    if (!phone || phone.length !== 11) {
      wx.showToast({
        title: '请输入正确的手机号',
        icon: 'none'
      })
      return
    }

    if (!code || code.length !== 6) {
      wx.showToast({
        title: '请输入6位验证码',
        icon: 'none'
      })
      return
    }

    this.setData({ loading: true })

    // 模拟登录
    setTimeout(() => {
      const userInfo = {
        nickname: '手机用户',
        avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200',
        phone: phone.substring(0, 3) + '****' + phone.substring(7),
        level: 1,
        points: 0,
        coupons: 3,
        balance: 0
      }

      app.globalData.userInfo = userInfo
      app.globalData.isLogin = true
      wx.setStorageSync('userInfo', userInfo)
      wx.setStorageSync('token', 'mock_token_' + Date.now())

      this.setData({ loading: false })

      wx.showToast({
        title: '登录成功',
        icon: 'success',
        success: () => {
          setTimeout(() => {
            this.navigateBack()
          }, 1500)
        }
      })
    }, 1000)
  },

  /**
   * 返回上一页
   */
  navigateBack() {
    const pages = getCurrentPages()
    if (pages.length > 1) {
      wx.navigateBack()
    } else {
      wx.switchTab({
        url: '/pages/home/home'
      })
    }
  },

  /**
   * 查看用户协议
   */
  onViewAgreement() {
    wx.showModal({
      title: '用户协议',
      content: '欢迎使用Coffee Bean小程序。使用本服务即表示您同意遵守我们的服务条款。我们将保护您的个人隐私和数据安全。',
      showCancel: false
    })
  },

  /**
   * 查看隐私政策
   */
  onViewPrivacy() {
    wx.showModal({
      title: '隐私政策',
      content: '我们重视您的隐私。您的个人信息仅用于提供更好的服务，不会泄露给第三方。',
      showCancel: false
    })
  }
})
