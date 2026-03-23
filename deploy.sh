#!/bin/bash

# ========================================
# 刺绣粉丝网站 - 自动部署脚本
# ========================================

echo "🚀 开始自动部署刺绣粉丝网站到 Vercel..."

# 颜色定义
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# 项目路径
PROJECT_DIR="c:/Users/queji/WorkBuddy/20260319220340/embroidery-fans"
cd "$PROJECT_DIR" || exit 1

# 检查 Git 仓库
if [ ! -d ".git" ]; then
    echo -e "${RED}❌ 错误: Git 仓库不存在${NC}"
    exit 1
fi

echo -e "${BLUE}✅ Git 仓库检查完成${NC}"

# 步骤 1: 构建
echo -e "\n${YELLOW}📦 步骤 1: 构建项目...${NC}"
npm run build
if [ $? -ne 0 ]; then
    echo -e "${RED}❌ 构建失败${NC}"
    exit 1
fi
echo -e "${GREEN}✅ 构建成功${NC}"

# 步骤 2: 提交更改
echo -e "\n${YELLOW}📝 步骤 2: 提交代码...${NC}"
git add .
git commit -m "chore: 准备部署" || echo "没有新的更改需要提交"
echo -e "${GREEN}✅ 代码提交完成${NC}"

# 步骤 3: 检查远程仓库
echo -e "\n${YELLOW}🔗 步骤 3: 检查 GitHub 仓库...${NC}"
if git remote get-url origin > /dev/null 2>&1; then
    echo -e "${GREEN}✅ 已配置远程仓库${NC}"
    git remote get-url origin
else
    echo -e "${RED}❌ 未配置远程仓库${NC}"
    echo ""
    echo "请手动执行以下命令:"
    echo ""
    echo "1. 在 GitHub 创建仓库: https://github.com/new"
    echo "   仓库名: embroidery-fans"
    echo ""
    echo "2. 添加远程仓库:"
    echo "   git remote add origin https://github.com/YOUR_USERNAME/embroidery-fans.git"
    echo ""
    echo "3. 推送代码:"
    echo "   git branch -M main"
    echo "   git push -u origin main"
    echo ""
    echo "4. 访问 Vercel 部署:"
    echo "   https://vercel.com/new"
    echo ""
    exit 1
fi

# 步骤 4: 推送到 GitHub
echo -e "\n${YELLOW}⬆️  步骤 4: 推送到 GitHub...${NC}"
git branch -M main
git push -u origin main
if [ $? -ne 0 ]; then
    echo -e "${RED}❌ 推送失败${NC}"
    echo ""
    echo "可能需要配置 GitHub 凭据。请访问:"
    echo "https://docs.github.com/zh/authentication/keeping-your-account-and-data-secure/creating-a-personal-access-token"
    exit 1
fi
echo -e "${GREEN}✅ 推送成功${NC}"

# 完成
echo -e "\n${GREEN}🎉 部署准备完成!${NC}"
echo ""
echo "接下来请在浏览器访问:"
echo "https://vercel.com/new"
echo ""
echo "导入你的 GitHub 仓库 'embroidery-fans' 并点击 Deploy 按钮"
echo ""
