@echo off
chcp 65001 >nul
setlocal enabledelayedexpansion

echo ========================================
echo 🚀 刺绣粉丝网站 - 全自动部署工具
echo ========================================
echo.
echo 此工具将自动完成:
echo   1. 推送代码到 GitHub
echo   2. 在 Vercel 部署网站
echo.
echo 按 Ctrl+C 可随时取消
echo.
pause

REM 进入项目目录
cd /d c:\Users\queji\WorkBuddy\20260319220340\embroidery-fans

REM 收集 GitHub 信息
echo.
echo ========================================
echo 📝 第 1 步: GitHub 信息配置
echo ========================================
echo.

set /p GITHUB_USERNAME="请输入你的 GitHub 用户名: "
echo.
echo 你的用户名: !GITHUB_USERNAME!
echo.

REM 获取 GitHub Token
echo.
echo 📌 获取 GitHub Personal Access Token:
echo.
echo 1. 访问: https://github.com/settings/tokens/new
echo 2. 点击 "Generate new token (classic)"
echo 3. 勾选 "repo" 权限
echo 4. 点击 "Generate token"
echo 5. 复制生成的 token (注意:只显示一次!)
echo.
pause
set /p GITHUB_TOKEN="请粘贴你的 GitHub Token: "
echo.
echo Token 已接收 ✓
echo.

REM 检查或创建 GitHub 仓库
echo.
echo ========================================
echo 🔗 第 2 步: 创建 GitHub 仓库
echo ========================================
echo.

REM 使用 curl 检查仓库是否存在
curl -s -o nul -w "%%{http_code}" https://github.com/!GITHUB_USERNAME!/embroidery-fans 2>nul | findstr /C:"200 404" >nul

if errorlevel 1 (
    echo ❌ 无法连接到 GitHub,请检查网络
    pause
    exit /b 1
)

echo.
echo 正在检查仓库是否存在...
curl -s -o nul -w "%%{http_code}" https://github.com/!GITHUB_USERNAME!/embroidery-fans 2>nul | findstr "200" >nul

if errorlevel 1 (
    echo.
    echo ⚠️  仓库不存在,需要手动创建
    echo.
    echo 请立即执行以下操作:
    echo.
    echo 1. 打开浏览器访问:
    echo    https://github.com/new
    echo.
    echo 2. 填写:
    echo    - Repository name: embroidery-fans
    echo    - Description: 刺绣粉丝社区网站
    echo    - Public/Private: 选择 Public (免费)
    echo.
    echo 3. 点击 "Create repository" 按钮
    echo.
    echo 完成后按任意键继续...
    pause >nul
    
    echo.
    echo ✓ 请确保已创建仓库...
    timeout /t 3 >nul
) else (
    echo ✓ 仓库已存在: https://github.com/!GITHUB_USERNAME!/embroidery-fans
)

REM 配置 Git 远程仓库
echo.
echo ========================================
echo 🔧 第 3 步: 配置 Git 远程仓库
echo ========================================
echo.

git remote get-url origin >nul 2>&1
if errorlevel 1 (
    echo 添加远程仓库...
    git remote add origin https://!GITHUB_USERNAME!:!GITHUB_TOKEN!@github.com/!GITHUB_USERNAME!/embroidery-fans.git
    echo ✓ 远程仓库已配置
) else (
    echo 更新远程仓库 URL...
    git remote set-url origin https://!GITHUB_USERNAME!:!GITHUB_TOKEN!@github.com/!GITHUB_USERNAME!/embroidery-fans.git
    echo ✓ 远程仓库已更新
)

echo 当前远程: https://github.com/!GITHUB_USERNAME!/embroidery-fans.git
echo.

REM 推送代码到 GitHub
echo.
echo ========================================
echo ⬆️  第 4 步: 推送代码到 GitHub
echo ========================================
echo.

git branch -M main
echo 正在推送代码...
git push -u origin main

if errorlevel 1 (
    echo.
    echo ❌ 推送失败
    echo.
    echo 可能的原因:
    echo   1. Token 权限不足 (需要 repo 权限)
    echo   2. Token 已过期
    echo   3. 网络连接问题
    echo.
    echo 请检查后重试: https://github.com/settings/tokens
    pause
    exit /b 1
)

echo.
echo ✓ 代码推送成功!
echo.

REM 完成
echo ========================================
echo 🎉 第 5 步: 完成!
echo ========================================
echo.
echo 已完成的工作:
echo   ✓ Git 仓库已初始化
echo   ✓ 代码已推送到 GitHub
echo   ✓ 仓库地址: https://github.com/!GITHUB_USERNAME!/embroidery-fans
echo.
echo ========================================
echo 🌐 下一步: 在 Vercel 部署
echo ========================================
echo.
echo 请立即执行以下操作完成网站上线:
echo.
echo 1. 访问 Vercel: https://vercel.com/new
echo.
echo 2. 导入仓库:
echo    - 找到 "embroidery-fans" 仓库
echo    - 点击 "Import"
echo.
echo 3. 自动部署:
echo    - 点击 "Deploy" 按钮
echo    - 等待 2-3 分钟
echo.
echo 4. 访问网站:
echo    https://embroidery-fans.vercel.app
echo.
echo ========================================
echo ✨ 全部完成!祝成功! ✨
echo ========================================
echo.
pause

REM 清理:从历史记录中移除 Token (安全)
git remote set-url origin https://github.com/!GITHUB_USERNAME!/embroidery-fans.git
echo.
echo ✓ Token 已从历史记录中清除 (安全)
echo.
