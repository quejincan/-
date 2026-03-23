@echo off
chcp 65001 >nul
echo ========================================
echo   开始部署到 Vercel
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
git commit -m "准备部署到 Vercel" --allow-empty

echo.
echo [4/5] 配置远程仓库...
echo 请输入你的 GitHub 仓库地址
echo 格式: https://github.com/你的用户名/embroidery-fans.git
echo.
set /p REPO_URL="仓库地址: "

if "%REPO_URL%"=="" (
    echo [错误] 仓库地址不能为空
    pause
    exit /b 1
)

git remote remove origin 2>nul
git remote add origin %REPO_URL%

echo.
echo [5/5] 推送代码到 GitHub...
git branch -M main
git push -u origin main

if %ERRORLEVEL% NEQ 0 (
    echo.
    echo ========================================
    echo   推送失败!
    echo ========================================
    echo.
    echo 可能的原因:
    echo 1. 仓库地址不正确
    echo 2. 没有权限推送到仓库
    echo 3. 网络连接问题
    echo.
    echo 请检查后重试
    pause
    exit /b 1
)

echo.
echo ========================================
echo   代码已成功推送到 GitHub!
echo ========================================
echo.
echo 接下来:
echo.
echo 1. 访问: https://vercel.com/new
echo 2. 选择你的 GitHub 账号
echo 3. 导入 embroidery-fans 仓库
echo 4. 点击 Deploy 按钮
echo 5. 等待 2-3 分钟
echo.
echo 部署成功后访问:
echo https://embroidery-fans.vercel.app
echo.
pause

echo.
echo 正在打开 Vercel 部署页面...
start https://vercel.com/new
