@echo off
REM =======================================
REM 刺绣粉丝网站 - 自动部署脚本 (Windows)
REM =======================================

echo ========================================
echo 🚀 开始自动部署刺绣粉丝网站到 Vercel
echo ========================================
echo.

cd /d c:\Users\queji\WorkBuddy\20260319220340\embroidery-fans

REM 步骤 1: 构建
echo [1/4] 📦 构建项目...
call npm run build
if errorlevel 1 (
    echo ❌ 构建失败
    pause
    exit /b 1
)
echo ✅ 构建成功
echo.

REM 步骤 2: 提交更改
echo [2/4] 📝 提交代码...
git add .
git commit -m "chore: 准备部署" || echo 没有新的更改需要提交
echo ✅ 代码提交完成
echo.

REM 步骤 3: 检查远程仓库
echo [3/4] 🔗 检查 GitHub 仓库...
git remote get-url origin >nul 2>&1
if errorlevel 1 (
    echo ❌ 未配置远程仓库
    echo.
    echo 请手动执行以下步骤:
    echo.
    echo 1. 在 GitHub 创建仓库:
    echo    https://github.com/new
    echo    仓库名: embroidery-fans
    echo.
    echo 2. 添加远程仓库:
    echo    git remote add origin https://github.com/YOUR_USERNAME/embroidery-fans.git
    echo.
    echo 3. 推送代码:
    echo    git branch -M main
    echo    git push -u origin main
    echo.
    echo 4. 访问 Vercel 部署:
    echo    https://vercel.com/new
    echo.
    pause
    exit /b 1
)
echo ✅ 已配置远程仓库
git remote get-url origin
echo.

REM 步骤 4: 推送到 GitHub
echo [4/4] ⬆️  推送到 GitHub...
git branch -M main
git push -u origin main
if errorlevel 1 (
    echo ❌ 推送失败
    echo.
    echo 可能需要配置 GitHub 凭据。
    echo 请访问: https://docs.github.com/zh/authentication/keeping-your-account-and-data-secure/creating-a-personal-access-token
    pause
    exit /b 1
)
echo ✅ 推送成功
echo.

echo ========================================
echo 🎉 部署准备完成!
echo ========================================
echo.
echo 接下来请在浏览器访问:
echo https://vercel.com/new
echo.
echo 导入你的 GitHub 仓库 'embroidery-fans' 并点击 Deploy 按钮
echo.
pause
