# Vercel 部署指南

## 🚀 部署步骤

### 第 1 步: 代码已推送

部署脚本已经启动,请在打开的窗口中:
1. 输入你的 GitHub 仓库地址
   - 格式: `https://github.com/你的用户名/embroidery-fans.git`
2. 等待代码推送完成

---

### 第 2 步: 登录 Vercel

1. 访问: https://vercel.com/login
2. 点击 "Continue with GitHub"
3. 使用你的 GitHub 账号登录
4. 授权 Vercel 访问你的仓库

---

### 第 3 步: 创建新项目

1. 登录后会自动跳转到 Dashboard
2. 点击 "Add New..." → "Project"

或者直接访问:
```
https://vercel.com/new
```

---

### 第 4 步: 导入仓库

1. 在 "Import Git Repository" 页面
2. 找到并选择 `embroidery-fans` 仓库
3. 点击 "Import" 按钮

**注意:** 如果没有看到你的仓库,点击 "Adjust GitHub App Permissions" 确保 Vercel 有访问权限

---

### 第 5 步: 配置项目

Vercel 会自动检测项目配置:

**Framework Preset:** Vite (自动检测)
**Build Command:** `npm run build` (自动检测)
**Output Directory:** `dist` (自动检测)

保持默认设置,直接点击 "Deploy"

---

### 第 6 步: 等待部署

1. 点击 "Deploy" 按钮
2. 等待 2-3 分钟
3. 看到绿色的 "✓ Production" 表示部署成功

---

### 第 7 步: 访问网站

部署成功后,点击访问链接:
```
https://embroidery-fans.vercel.app
```

---

## 📋 配置说明

### 环境变量 (可选)

如果项目需要环境变量:

1. 在项目页面点击 "Settings"
2. 选择 "Environment Variables"
3. 添加变量:
   - Name: 变量名
   - Value: 变量值
4. 点击 "Save"
5. 重新部署项目

---

### 自定义域名 (可选)

#### 使用 Vercel 免费域名

默认域名: `https://embroidery-fans.vercel.app`

#### 绑定自定义域名

1. 在项目页面点击 "Settings"
2. 选择 "Domains"
3. 输入你的域名 (例如: `www.yourdomain.com`)
4. 点击 "Add"
5. 按提示配置 DNS 记录

---

## 🎯 部署检查清单

- [ ] 代码已推送到 GitHub
- [ ] Vercel 已登录 GitHub 账号
- [ ] Vercel 有仓库访问权限
- [ ] 项目已导入
- [ ] 构建配置正确
- [ ] 部署成功 (绿色 ✓)
- [ ] 网站可以访问

---

## 🆘 常见问题

### Q1: 找不到仓库?

A: 检查:
- 仓库名称是否是 `embroidery-fans`
- 仓库是否是 Public
- Vercel 是否有 GitHub 访问权限

解决方法:
1. 点击 "Adjust GitHub App Permissions"
2. 授予 Vercel 访问所有仓库的权限
3. 重新导入

---

### Q2: 构建失败?

A: 检查:
- `package.json` 是否存在
- `npm run build` 命令是否正确
- 是否有依赖安装错误

查看构建日志:
1. 点击红色的部署记录
2. 查看详细的错误信息
3. 根据错误信息修复问题

---

### Q3: 部署成功但网站打不开?

A: 检查:
- 域名是否正确
- 是否有 DNS 缓存
- 等待几分钟让 CDN 生效

解决方法:
1. 清除浏览器缓存
2. 使用无痕模式打开
3. 等待 5-10 分钟

---

### Q4: 如何重新部署?

A: 方法 1: 自动部署
```
推送代码到 GitHub,自动触发部署
```

方法 2: 手动部署
```
1. 打开 Vercel 项目页面
2. 点击 "Deployments"
3. 点击 "Redeploy"
```

---

### Q5: 如何回滚到之前的版本?

A:
```
1. 打开 Vercel 项目页面
2. 点击 "Deployments"
3. 找到要回滚的版本
4. 点击 "..."
5. 选择 "Promote to Production"
```

---

## 📊 部署后管理

### 查看日志

1. 打开项目页面
2. 点击 "Logs"
3. 查看实时日志

### 监控性能

1. 打开项目页面
2. 点击 "Analytics"
3. 查看访问数据

### 管理域名

1. 打开项目页面
2. 点击 "Settings" → "Domains"
3. 添加或删除域名

---

## 🎊 部署成功标志

✅ 看到绿色的 "Production" 徽章
✅ 访问域名显示网站内容
✅ 所有功能正常工作
✅ 控制台没有错误

---

## 📞 需要更多帮助?

- Vercel 文档: https://vercel.com/docs
- Vercel 支持: https://vercel.com/support

---

**祝你部署成功!** 🚀
