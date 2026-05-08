/**
 * 地址管理页面
 * @description 管理收货地址、支持选择模式
 */
Page({
  data: {
    addresses: [
      {
        id: 1,
        name: '张三',
        phone: '138****8888',
        address: '广东省深圳市南山区科技园南区科苑路8号',
        isDefault: true
      },
      {
        id: 2,
        name: '李四',
        phone: '139****9999',
        address: '广东省深圳市南山区蛇口海上世界',
        isDefault: false
      }
    ],
    showAddModal: false,
    editingAddress: null,
    form: {
      name: '',
      phone: '',
      address: '',
      isDefault: false
    },
    // 是否选择模式（从结算页进入）
    selectMode: false
  },

  onLoad(options) {
    // 判断是否为选择地址模式
    if (options.select === 'true') {
      this.setData({ selectMode: true })
      wx.setNavigationBarTitle({ title: '选择配送地址' })
    }
  },

  // 选择地址（选择模式下）
  onSelectAddress(e) {
    if (!this.data.selectMode) return
    
    const { id } = e.currentTarget.dataset
    const address = this.data.addresses.find(a => a.id === id)
    
    if (address) {
      // 存储选中的地址
      wx.setStorageSync('selectedAddress', address)
      // 返回结算页
      wx.navigateBack()
    }
  },

  // 添加地址
  onAddAddress() {
    this.setData({
      showAddModal: true,
      editingAddress: null,
      form: {
        name: '',
        phone: '',
        address: '',
        isDefault: false
      }
    })
  },

  // 编辑地址
  onEditAddress(e) {
    const { id } = e.currentTarget.dataset
    const address = this.data.addresses.find(a => a.id === id)
    if (address) {
      this.setData({
        showAddModal: true,
        editingAddress: address,
        form: { ...address }
      })
    }
  },

  // 删除地址
  onDeleteAddress(e) {
    const { id } = e.currentTarget.dataset
    wx.showModal({
      title: '提示',
      content: '确定删除此地址？',
      success: (res) => {
        if (res.confirm) {
          const addresses = this.data.addresses.filter(a => a.id !== id)
          this.setData({ addresses })
          wx.showToast({ title: '已删除', icon: 'success' })
        }
      }
    })
  },

  // 设为默认
  onSetDefault(e) {
    const { id } = e.currentTarget.dataset
    const addresses = this.data.addresses.map(a => ({
      ...a,
      isDefault: a.id === id
    }))
    this.setData({ addresses })
    wx.showToast({ title: '设置成功', icon: 'success' })
  },

  // 表单输入
  onNameInput(e) {
    this.setData({ 'form.name': e.detail.value })
  },

  onPhoneInput(e) {
    this.setData({ 'form.phone': e.detail.value })
  },

  onAddressInput(e) {
    this.setData({ 'form.address': e.detail.value })
  },

  onDefaultChange(e) {
    this.setData({ 'form.isDefault': e.detail.value })
  },

  // 保存地址
  onSaveAddress() {
    const { form, editingAddress, addresses, selectMode } = this.data
    
    if (!form.name || !form.phone || !form.address) {
      wx.showToast({ title: '请填写完整信息', icon: 'none' })
      return
    }

    let newAddresses = []
    let savedAddress = null

    if (editingAddress) {
      // 编辑
      newAddresses = addresses.map(a => {
        if (a.id === editingAddress.id) {
          savedAddress = { ...form, id: a.id }
          return savedAddress
        }
        if (form.isDefault) {
          return { ...a, isDefault: false }
        }
        return a
      })
    } else {
      // 新增
      savedAddress = {
        ...form,
        id: Date.now()
      }
      if (form.isDefault) {
        newAddresses = addresses.map(a => ({ ...a, isDefault: false }))
        newAddresses.push(savedAddress)
      } else {
        newAddresses = [...addresses, savedAddress]
      }
    }

    this.setData({ 
      addresses: newAddresses,
      showAddModal: false 
    })
    
    wx.showToast({ title: '保存成功', icon: 'success' })

    // 选择模式下，保存后自动选中该地址并返回
    if (selectMode && savedAddress) {
      setTimeout(() => {
        wx.setStorageSync('selectedAddress', savedAddress)
        wx.navigateBack()
      }, 500)
    }
  },

  // 关闭弹窗
  onCloseModal() {
    this.setData({ showAddModal: false })
  },

  preventBubble() {}
})
