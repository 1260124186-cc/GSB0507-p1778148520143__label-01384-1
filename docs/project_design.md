# 咖啡品牌小程序 - 项目设计文档

## 1. 系统架构

```mermaid
flowchart TD
    subgraph 用户端小程序
        A[首页] --> B[轮播Banner]
        A --> C[推荐商品]
        A --> D[活动入口]
        
        E[点单页] --> F[商品分类]
        E --> G[商品列表]
        E --> H[购物车]
        
        I[订单页] --> J[订单列表]
        I --> K[订单详情]
        
        L[我的] --> M[用户信息]
        L --> N[会员中心]
        L --> O[设置]
    end
    
    subgraph TabBar导航
        TAB1[首页Tab]
        TAB2[点单Tab]
        TAB3[订单Tab]
        TAB4[我的Tab]
    end
    
    TAB1 --> A
    TAB2 --> E
    TAB3 --> I
    TAB4 --> L
```

## 2. 页面结构

### 2.1 首页 (Home)
- 顶部搜索栏
- 轮播Banner广告
- 快捷入口（新品、优惠、会员专享）
- 推荐商品展示
- 当季特饮

### 2.2 点单页 (Order)
- 门店选择
- 左侧分类导航
- 右侧商品列表
- 底部购物车浮层

### 2.3 订单页 (Orders)
- Tab切换（全部/待付款/制作中/待取餐/已完成）
- 订单卡片列表
- 订单状态追踪

### 2.4 我的页面 (Mine)
- 用户头像与信息
- 会员等级与积分
- 功能入口网格
- 常用功能列表

## 3. UI/UX 设计规范

### 3.1 色彩系统
| 用途 | 色值 | 说明 |
|------|------|------|
| 主色调 | #8B4513 | 咖啡棕，品牌主色 |
| 辅助色 | #D4A574 | 奶咖色，温暖感 |
| 强调色 | #F5DEB3 | 小麦色，点缀 |
| 背景色 | #FBF8F5 | 米白色，页面背景 |
| 卡片色 | #FFFFFF | 纯白，卡片背景 |
| 文字主色 | #333333 | 深灰，主要文字 |
| 文字次色 | #666666 | 中灰，次要文字 |
| 文字弱色 | #999999 | 浅灰，辅助文字 |

### 3.2 字体规范
- 标题：32rpx, font-weight: 600
- 正文：28rpx, font-weight: 400
- 辅助：24rpx, font-weight: 400
- 价格：32rpx, font-weight: 700

### 3.3 间距系统
- xs: 8rpx
- sm: 16rpx
- md: 24rpx
- lg: 32rpx
- xl: 48rpx

### 3.4 圆角规范
- 小圆角：8rpx（按钮、标签）
- 中圆角：16rpx（卡片、输入框）
- 大圆角：24rpx（模态框、底部弹窗）

### 3.5 阴影规范
```css
/* 卡片阴影 */
box-shadow: 0 4rpx 20rpx rgba(139, 69, 19, 0.08);

/* 浮层阴影 */
box-shadow: 0 -4rpx 20rpx rgba(0, 0, 0, 0.1);
```

## 4. 数据模型

### 4.1 商品 (Product)
```javascript
{
  id: Number,
  name: String,
  description: String,
  price: Number,
  originalPrice: Number,
  image: String,
  categoryId: Number,
  tags: Array<String>,
  specs: Array<{name, options}>,
  isHot: Boolean,
  isNew: Boolean
}
```

### 4.2 订单 (Order)
```javascript
{
  id: String,
  orderNo: String,
  status: Number, // 0待付款 1待制作 2制作中 3待取餐 4已完成 5已取消
  items: Array<OrderItem>,
  totalPrice: Number,
  createTime: String,
  storeName: String
}
```

### 4.3 用户 (User)
```javascript
{
  id: Number,
  nickname: String,
  avatar: String,
  phone: String,
  level: Number,
  points: Number,
  coupons: Number
}
```

## 5. 文件结构

```
coffee-mini-program/
├── app.js                    # 小程序入口
├── app.json                  # 全局配置
├── app.wxss                  # 全局样式
├── project.config.json       # 项目配置
├── sitemap.json             # 站点地图
├── pages/
│   ├── home/                # 首页
│   ├── order/               # 点单页
│   ├── orders/              # 订单页
│   └── mine/                # 我的页面
├── components/
│   ├── product-card/        # 商品卡片组件
│   ├── cart-bar/            # 购物车栏组件
│   └── order-card/          # 订单卡片组件
├── utils/
│   ├── request.js           # 网络请求封装
│   ├── util.js              # 工具函数
│   └── store.js             # 简易状态管理
├── images/                  # 图片资源
└── README.md                # 项目说明
```
