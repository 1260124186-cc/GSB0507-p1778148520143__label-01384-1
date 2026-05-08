/**
 * 生成TabBar图标脚本
 * 运行方式: node scripts/generate-icons.js
 * 
 * 注意：此脚本需要安装 canvas 库
 * npm install canvas
 */

const fs = require('fs');
const path = require('path');

// 确保目录存在
const imagesDir = path.join(__dirname, '..', 'images', 'tabbar');
if (!fs.existsSync(imagesDir)) {
  fs.mkdirSync(imagesDir, { recursive: true });
}

// 图标配置
const icons = [
  { name: 'home', emoji: '🏠', color: '#999999', activeColor: '#8B4513' },
  { name: 'order', emoji: '☕', color: '#999999', activeColor: '#8B4513' },
  { name: 'orders', emoji: '📋', color: '#999999', activeColor: '#8B4513' },
  { name: 'mine', emoji: '👤', color: '#999999', activeColor: '#8B4513' }
];

// 尝试使用canvas生成图标
try {
  const { createCanvas } = require('canvas');
  
  icons.forEach(icon => {
    // 普通状态
    generateIcon(icon.name, icon.emoji, icon.color, false);
    // 选中状态
    generateIcon(icon.name, icon.emoji, icon.activeColor, true);
  });
  
  function generateIcon(name, emoji, color, isActive) {
    const size = 81;
    const canvas = createCanvas(size, size);
    const ctx = canvas.getContext('2d');
    
    // 清空背景（透明）
    ctx.clearRect(0, 0, size, size);
    
    // 绘制emoji
    ctx.font = '50px "Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji"';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(emoji, size / 2, size / 2);
    
    // 保存文件
    const fileName = isActive ? `${name}-active.png` : `${name}.png`;
    const filePath = path.join(imagesDir, fileName);
    const buffer = canvas.toBuffer('image/png');
    fs.writeFileSync(filePath, buffer);
    console.log(`✅ 生成图标: ${fileName}`);
  }
  
  console.log('\n🎉 所有图标生成完成！');
  
} catch (error) {
  console.log('⚠️ 未安装canvas库，将生成占位图标说明...\n');
  
  // 生成占位文件说明
  const readme = `# TabBar 图标说明

由于无法自动生成图标，请按以下方式获取图标：

## 方式一：使用在线工具
1. 访问 https://www.iconfont.cn/ 或 https://icons8.com/
2. 搜索以下图标：
   - home (首页图标)
   - coffee (咖啡图标)
   - list/order (订单图标)
   - user (用户图标)
3. 下载 81x81 像素的 PNG 格式图标
4. 分别保存为普通和选中状态（选中状态使用 #8B4513 颜色）

## 方式二：使用 Figma/Sketch
1. 创建 81x81 像素画布
2. 添加图标（可使用以下emoji：🏠 ☕ 📋 👤）
3. 导出为 PNG 格式

## 文件命名规范
- home.png / home-active.png
- order.png / order-active.png
- orders.png / orders-active.png
- mine.png / mine-active.png

## 颜色规范
- 普通状态：#999999
- 选中状态：#8B4513
`;
  
  fs.writeFileSync(path.join(imagesDir, 'README.md'), readme);
  console.log('📄 已生成图标说明文件: images/tabbar/README.md');
  
  // 生成简单的占位SVG转PNG说明
  console.log('\n💡 提示：您可以使用以下命令安装canvas库后重新运行脚本：');
  console.log('   npm install canvas');
  console.log('   node scripts/generate-icons.js\n');
}
