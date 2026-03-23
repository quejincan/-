@echo off
chcp 65001 >nul
echo ========================================
echo   一键部署到 Vercel
echo ========================================
echo.

cd /d "%~dp0"

echo [1/5] 检查 Git 状态...
git status

echo.
echo [2/5] 添加所有文件...
git add .

echo.
echo [3/5] 提交代码...
git commit -m "准备部署到 Vercel"

echo.
echo [4/5] 配置远程仓库...
set /p REPO_URL="请输入 GitHub 仓库地址 (例如: https://github.com/username/embroidery-fans.git): "
git remote add origin %REPO_URL% 2>nul || git remote set-url origin %REPO_URL%

echo.
echo [5/5] 推送代码到 GitHub...
git branch -M main
git push -u origin main

echo.
echo ========================================
echo   代码已推送到 GitHub!
echo ========================================
echo.
echo 接下来:
echo 1. 访问 https://vercel.com/new
echo 2. 导入你的 GitHub 仓库
echo 3. 点击 Deploy 按钮
echo 4. 等待 2-3 分钟
echo.
echo 访问网站: https://embroidery-fans.vercel.app
echo.
pause
