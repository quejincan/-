# 刺绣粉丝网站

一个基于 React + Vite + Tailwind CSS 构建的刺绣爱好者社区网站。

## ✨ 功能特性

- 🏠 首页 - 展示网站核心内容和导航
- 🛒 商城 - 刺绣相关商品展示和销售
- 🎨 图案库 - 刺绣图案资源和下载
- 📚 教程 - 刺绣教学视频和教程
- 🏭 绣花机 - 绣花机产品展示
- 🏮 非遗 - 非遗刺绣文化展示
- 💼 招聘 - 行业招聘信息
- 📺 直播 - 实时直播和回放
- 🔐 后台管理 - 完整的后台管理系统

## 🚀 快速开始

### 安装依赖

```bash
npm install
```

### 本地开发

```bash
npm run dev
```

访问 http://localhost:5173

### 构建生产版本

```bash
npm run build
```

### 预览构建结果

```bash
npm run preview
```

## 📦 技术栈

- **框架**: React 18.2
- **构建工具**: Vite 5.0
- **语言**: TypeScript 5.2
- **样式**: Tailwind CSS 3.4
- **路由**: React Router DOM 7.13
- **图标**: Lucide React 0.577

## 🌐 部署到 Vercel

详细部署步骤请查看 [部署指南.md](./部署指南.md)

快速部署:

1. 推送代码到 GitHub
2. 在 Vercel 导入 GitHub 仓库
3. 点击 Deploy 按钮即可

## 📁 项目结构

```
embroidery-fans/
├── src/
│   ├── Admin.tsx          # 后台管理页面
│   ├── App.tsx            # 主应用组件
│   ├── App.css            # 应用样式
│   ├── index.css          # 全局样式
│   └── main.tsx           # 应用入口
├── public/                # 静态资源
├── dist/                  # 构建输出目录
├── 部署指南.md            # 部署指南文档
└── package.json           # 项目配置
```

## 🔧 后台管理功能

### 商城管理
- 添加商品 (支持图片、规格、视频上传)
- 商品分类管理
- 库存和价格管理
- 商品状态控制 (在售/售罄/下架)

### 图案管理
- 上传刺绣图案
- 分类管理
- 作者信息管理
- 发布状态控制

### 教程管理
- 发布新教程
- 难度等级设置
- 查看量统计

### 其他模块
- 绣花机管理
- 非遗项目管理
- 招聘信息发布
- 直播管理

## 📝 开发说明

### 添加新页面
1. 在 `src/` 目录下创建新的组件文件
2. 在 `App.tsx` 中添加路由
3. 在导航菜单中添加入口

### 修改样式
- 使用 Tailwind CSS 类名
- 修改 `src/index.css` 中的全局样式
- 修改 `tailwind.config.cjs` 中的主题配置

## 🤝 贡献

欢迎提交 Issue 和 Pull Request!

## 📄 许可证

MIT License

---

**开发者**: Embroidery Fans Team
**版本**: 1.0.0
**最后更新**: 2026-03-23
