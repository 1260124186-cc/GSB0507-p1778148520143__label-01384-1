/**
 * 简易状态管理
 * 用于存储模拟数据
 */

// 商品分类数据
const categories = [
  { id: 1, name: '经典咖啡', icon: '☕' },
  { id: 2, name: '特调饮品', icon: '🍹' },
  { id: 3, name: '茶饮系列', icon: '🍵' },
  { id: 4, name: '轻食甜点', icon: '🍰' },
  { id: 5, name: '咖啡豆', icon: '🫘' }
]

// 商品数据
const products = [
  // 经典咖啡
  {
    id: 1,
    categoryId: 1,
    name: '美式咖啡',
    nameEn: 'Americano',
    description: '浓缩咖啡与热水的完美结合，醇厚顺滑',
    price: 22,
    originalPrice: 28,
    image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=400',
    tags: ['经典', '低卡'],
    isHot: true,
    isNew: false,
    specs: [
      { name: '温度', options: ['热', '冰', '去冰'] },
      { name: '规格', options: ['中杯', '大杯'], prices: [0, 4] },
      { name: '糖度', options: ['正常', '少糖', '无糖'] }
    ],
    sales: 1280
  },
  {
    id: 2,
    categoryId: 1,
    name: '拿铁咖啡',
    nameEn: 'Caffè Latte',
    description: '意式浓缩与绵密奶泡的经典组合',
    price: 28,
    originalPrice: 35,
    image: 'https://images.unsplash.com/photo-1561882468-9110e03e0f78?w=400',
    tags: ['人气TOP1'],
    isHot: true,
    isNew: false,
    specs: [
      { name: '温度', options: ['热', '冰', '去冰'] },
      { name: '规格', options: ['中杯', '大杯'], prices: [0, 4] },
      { name: '奶类', options: ['全脂牛奶', '脱脂牛奶', '燕麦奶'], prices: [0, 0, 3] }
    ],
    sales: 2560
  },
  {
    id: 3,
    categoryId: 1,
    name: '卡布奇诺',
    nameEn: 'Cappuccino',
    description: '浓缩咖啡、蒸奶与奶泡的黄金比例',
    price: 30,
    originalPrice: 36,
    image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=400',
    tags: ['意式经典'],
    isHot: false,
    isNew: false,
    specs: [
      { name: '温度', options: ['热'] },
      { name: '规格', options: ['中杯', '大杯'], prices: [0, 4] }
    ],
    sales: 890
  },
  {
    id: 4,
    categoryId: 1,
    name: '焦糖玛奇朵',
    nameEn: 'Caramel Macchiato',
    description: '香浓焦糖与香草的甜蜜邂逅',
    price: 32,
    originalPrice: 38,
    image: 'https://images.unsplash.com/photo-1485808191679-5f86510681a2?w=400',
    tags: ['甜蜜推荐'],
    isHot: false,
    isNew: false,
    specs: [
      { name: '温度', options: ['热', '冰'] },
      { name: '规格', options: ['中杯', '大杯'], prices: [0, 4] },
      { name: '糖度', options: ['正常', '少糖'] }
    ],
    sales: 756
  },
  // 特调饮品
  {
    id: 5,
    categoryId: 2,
    name: '生椰拿铁',
    nameEn: 'Coconut Latte',
    description: '新鲜椰浆与咖啡的热带风情',
    price: 35,
    originalPrice: 42,
    image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=400',
    tags: ['爆款', '网红'],
    isHot: true,
    isNew: false,
    specs: [
      { name: '温度', options: ['冰', '去冰'] },
      { name: '规格', options: ['中杯', '大杯'], prices: [0, 5] },
      { name: '椰浆', options: ['正常', '加浓'], prices: [0, 3] }
    ],
    sales: 3680
  },
  {
    id: 6,
    categoryId: 2,
    name: '桂花风味拿铁',
    nameEn: 'Osmanthus Latte',
    description: '桂花香气与醇厚咖啡的诗意融合',
    price: 36,
    originalPrice: 42,
    image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400',
    tags: ['新品', '秋季限定'],
    isHot: false,
    isNew: true,
    specs: [
      { name: '温度', options: ['热', '冰'] },
      { name: '规格', options: ['中杯', '大杯'], prices: [0, 5] }
    ],
    sales: 520
  },
  {
    id: 7,
    categoryId: 2,
    name: '橙皮美式',
    nameEn: 'Orange Peel Americano',
    description: '清新柑橘香气唤醒味蕾',
    price: 28,
    originalPrice: 32,
    image: 'https://images.unsplash.com/photo-1497636577773-f1231844b336?w=400',
    tags: ['清爽'],
    isHot: false,
    isNew: true,
    specs: [
      { name: '温度', options: ['冰'] },
      { name: '规格', options: ['中杯', '大杯'], prices: [0, 4] }
    ],
    sales: 380
  },
  // 茶饮系列
  {
    id: 8,
    categoryId: 3,
    name: '茉莉花茶',
    nameEn: 'Jasmine Tea',
    description: '清香茉莉，沁人心脾',
    price: 18,
    originalPrice: 22,
    image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=400',
    tags: ['清新'],
    isHot: false,
    isNew: false,
    specs: [
      { name: '温度', options: ['热', '冰'] },
      { name: '规格', options: ['中杯', '大杯'], prices: [0, 3] }
    ],
    sales: 420
  },
  {
    id: 9,
    categoryId: 3,
    name: '红茶拿铁',
    nameEn: 'Black Tea Latte',
    description: '斯里兰卡红茶与丝滑牛奶的邂逅',
    price: 26,
    originalPrice: 30,
    image: 'https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=400',
    tags: ['人气'],
    isHot: true,
    isNew: false,
    specs: [
      { name: '温度', options: ['热', '冰', '去冰'] },
      { name: '规格', options: ['中杯', '大杯'], prices: [0, 4] },
      { name: '糖度', options: ['正常', '少糖', '无糖'] }
    ],
    sales: 680
  },
  // 轻食甜点
  {
    id: 10,
    categoryId: 4,
    name: '提拉米苏',
    nameEn: 'Tiramisu',
    description: '意式经典，层层醇香',
    price: 38,
    originalPrice: 45,
    image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=400',
    tags: ['招牌'],
    isHot: true,
    isNew: false,
    specs: [],
    sales: 560
  },
  {
    id: 11,
    categoryId: 4,
    name: '巧克力熔岩蛋糕',
    nameEn: 'Chocolate Lava Cake',
    description: '浓郁巧克力，流心诱惑',
    price: 42,
    originalPrice: 48,
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=400',
    tags: ['必尝'],
    isHot: false,
    isNew: false,
    specs: [],
    sales: 320
  },
  {
    id: 12,
    categoryId: 4,
    name: '可颂',
    nameEn: 'Croissant',
    description: '法式酥脆，黄油香浓',
    price: 18,
    originalPrice: 22,
    image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=400',
    tags: ['早餐推荐'],
    isHot: false,
    isNew: false,
    specs: [
      { name: '口味', options: ['原味', '杏仁', '巧克力'], prices: [0, 5, 5] }
    ],
    sales: 890
  },
  // 咖啡豆
  {
    id: 13,
    categoryId: 5,
    name: '哥伦比亚咖啡豆',
    nameEn: 'Colombia Coffee Beans',
    description: '中度烘焙，坚果与巧克力风味',
    price: 128,
    originalPrice: 158,
    image: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=400',
    tags: ['精品'],
    isHot: false,
    isNew: false,
    specs: [
      { name: '规格', options: ['200g', '500g'], prices: [0, 200] },
      { name: '研磨', options: ['咖啡豆', '粗粉', '中粉', '细粉'] }
    ],
    sales: 120
  },
  {
    id: 14,
    categoryId: 5,
    name: '埃塞俄比亚耶加雪菲',
    nameEn: 'Ethiopia Yirgacheffe',
    description: '浅度烘焙，花香与柑橘酸质',
    price: 168,
    originalPrice: 198,
    image: 'https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=400',
    tags: ['精选', '单品'],
    isHot: false,
    isNew: true,
    specs: [
      { name: '规格', options: ['200g', '500g'], prices: [0, 250] },
      { name: '研磨', options: ['咖啡豆', '粗粉', '中粉', '细粉'] }
    ],
    sales: 85
  }
]

// 轮播图数据
const banners = [
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=800',
    title: '秋日新品上市',
    link: ''
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=800',
    title: '会员专享8折',
    link: ''
  },
  {
    id: 3,
    image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800',
    title: '生椰拿铁限时特惠',
    link: ''
  }
]

// 模拟订单数据
const orders = [
  {
    id: 'order001',
    orderNo: 'CB20240115000001',
    status: 3,
    items: [
      { product: products[1], specs: [{ name: '温度', value: '冰' }, { name: '规格', value: '大杯' }], quantity: 2 },
      { product: products[4], specs: [{ name: '温度', value: '冰' }, { name: '规格', value: '中杯' }], quantity: 1 }
    ],
    totalPrice: 99,
    createTime: '2024-01-15 14:30:00',
    storeName: '咖啡豆·万象城店',
    pickupCode: 'A088'
  },
  {
    id: 'order002',
    orderNo: 'CB20240114000002',
    status: 4,
    items: [
      { product: products[0], specs: [{ name: '温度', value: '热' }, { name: '规格', value: '中杯' }], quantity: 1 }
    ],
    totalPrice: 22,
    createTime: '2024-01-14 09:15:00',
    storeName: '咖啡豆·科技园店',
    pickupCode: 'B023'
  },
  {
    id: 'order003',
    orderNo: 'CB20240113000003',
    status: 4,
    items: [
      { product: products[9], specs: [], quantity: 1 },
      { product: products[1], specs: [{ name: '温度', value: '热' }, { name: '规格', value: '中杯' }], quantity: 2 }
    ],
    totalPrice: 94,
    createTime: '2024-01-13 16:45:00',
    storeName: '咖啡豆·万象城店',
    pickupCode: 'A056'
  }
]

// 用户信息
const userInfo = {
  id: 1,
  nickname: '咖啡爱好者',
  avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200',
  phone: '138****8888',
  level: 3,
  levelName: '黄金会员',
  points: 2580,
  coupons: 5,
  balance: 128.50
}

// 门店列表
const stores = [
  {
    id: 1,
    name: '咖啡豆·万象城店',
    address: '深圳市南山区万象城L1层',
    distance: 1200,
    businessHours: '08:00-22:00',
    phone: '0755-88888888'
  },
  {
    id: 2,
    name: '咖啡豆·科技园店',
    address: '深圳市南山区科技园科苑路',
    distance: 2500,
    businessHours: '07:30-21:00',
    phone: '0755-88888889'
  },
  {
    id: 3,
    name: '咖啡豆·海岸城店',
    address: '深圳市南山区海岸城购物中心B1',
    distance: 3800,
    businessHours: '09:00-22:00',
    phone: '0755-88888890'
  }
]

module.exports = {
  categories,
  products,
  banners,
  orders,
  userInfo,
  stores
}
