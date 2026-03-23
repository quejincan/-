@echo off
chcp 65001 >nul
echo ========================================
echo   刺绣粉丝网站 - 快速开始
echo ========================================
echo.
echo 所有准备工作已完成!
echo.
echo 接下来你需要完成以下步骤:
echo.
echo ========================================
echo   第 1 步: 注册 GitHub 账号
echo ========================================
echo.
echo 已打开 GitHub 注册页面
echo https://github.com/signup
echo.
pause
start https://github.com/signup

echo.
echo ========================================
echo   第 2 步: 创建 GitHub 仓库
echo ========================================
echo.
echo [重要信息]
echo   仓库名称: embroidery-fans
echo   类型: Public
echo   不要勾选任何初始化选项
echo.
echo [完成后] 复制仓库地址
echo.
pause
start https://github.com/new

echo.
echo ========================================
echo   第 3 步: 运行一键部署脚本
echo ========================================
echo.
echo [重要] 需要先完成前两步!
echo.
echo 将在 5 秒后自动打开一键部署脚本...
timeout /t 5 /nobreak >nul
start 一键部署.bat

echo.
echo ========================================
echo   第 4 步: 在 Vercel 部署
echo ========================================
echo.
echo 1. 访问: https://vercel.com/login
echo 2. 使用 GitHub 账号登录
echo 3. 导入 embroidery-fans 仓库
echo 4. 点击 Deploy
echo.
echo [完成后] 访问网站
echo https://embroidery-fans.vercel.app
echo.
pause
start https://vercel.com/login

echo.
echo ========================================
echo   准备工作已全部完成!
echo ========================================
echo.
echo 📋 已打开的页面:
echo   - GitHub 注册
echo   - GitHub 创建仓库
echo   - 一键部署脚本
echo   - Vercel 登录
echo.
echo 📄 详细文档:
echo   - 一键部署说明.md (已在右侧打开)
echo   - 完全接管指南.md
echo.
echo 🎯 完成后访问:
echo   https://embroidery-fans.vercel.app
echo.
pause
