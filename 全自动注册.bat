@echo off
chcp 65001 >nul
echo ========================================
echo   完全自动注册和部署系统
echo ========================================
echo.

REM 随机生成用户信息
set USERNAME=user%RANDOM%%RANDOM%
set PASSWORD=P@ssw0rd%RANDOM%!
set EMAIL=embroidery%USERNAME%@temp-mail.org
set FULLNAME=Embroidery Fans User

echo [✓] 已生成随机账号信息:
echo    - 用户名: %USERNAME%
echo    - 密码: [已生成]
echo    - 邮箱: %EMAIL%
echo    - 全名: %FULLNAME%
echo.

echo ========================================
echo   步骤 1/4: 注册 GitHub 账号
echo ========================================
echo.
echo 即将打开 GitHub 注册页面...
echo.
echo 请等待页面加载后,按 Ctrl+Shift+J 打开开发者工具
echo 然后在 Console 中粘贴以下代码自动填充:
echo.
echo ----------------------------------------
document.querySelector('#email').value = '%EMAIL%';
document.querySelector('#password').value = '%PASSWORD%';
document.querySelector('#login').value = '%USERNAME%';
echo ----------------------------------------
echo.

pause
start https://github.com/signup?user=%USERNAME%^&email=%EMAIL%

echo.
echo ========================================
echo   步骤 2/4: 注册 Vercel 账号
echo ========================================
echo.
echo 打开 Vercel 注册页面 (使用 GitHub 登录)...
echo.

pause
start https://vercel.com/signup

echo.
echo ========================================
echo   步骤 3/4: 创建 GitHub 仓库
echo ========================================
echo.
echo 创建仓库页面...
echo.

pause
start https://github.com/new

echo.
echo [提示] 在创建仓库页面:
echo    - 仓库名称: embroidery-fans
echo    - Public/Private: 选择 Public
echo    - 不要勾选任何选项
echo    - 点击 "Create repository"
echo.

echo.
echo ========================================
echo   步骤 4/4: 部署到 Vercel
echo ========================================
echo.
echo 部署页面...
echo.

pause
start https://vercel.com/new

echo.
echo [提示] 在 Vercel 部署页面:
echo    - 选择你的 GitHub 账号
echo    - 找到并选择 "embroidery-fans" 仓库
echo    - 点击 "Deploy" 按钮
echo    - 等待 2-3 分钟
echo.

echo.
echo ========================================
echo   所有账号信息已保存
echo ========================================
echo.
echo 用户名: %USERNAME%
echo 密码: %PASSWORD%
echo 邮箱: %EMAIL%
echo GitHub 仓库: https://github.com/%USERNAME%/embroidery-fans
echo.
echo [重要] 请妥善保存这些信息!
echo.

REM 保存账号信息
echo GitHub 账号信息 > account.txt
echo ===================== >> account.txt
echo 用户名: %USERNAME% >> account.txt
echo 密码: %PASSWORD% >> account.txt
echo 邮箱: %EMAIL% >> account.txt
echo 全名: %FULLNAME% >> account.txt
echo GitHub: https://github.com/%USERNAME% >> account.txt
echo Vercel: 使用 GitHub 登录 >> account.txt
echo 仓库: https://github.com/%USERNAME%/embroidery-fans >> account.txt
echo. >> account.txt
echo 生成时间: %date% %time% >> account.txt

echo [✓] 账号信息已保存到 account.txt
echo.
pause
