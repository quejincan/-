// 自动部署脚本
// 在 GitHub 仓库创建页面或 Vercel 导入页面运行

function autoDeploy() {
  console.log('========================================');
  console.log('  自动部署脚本');
  console.log('========================================');

  const currentUrl = window.location.href;

  // 检测当前页面类型
  if (currentUrl.includes('github.com/new')) {
    console.log('[检测] 当前是 GitHub 创建仓库页面');
    autoCreateGitHubRepo();
  } else if (currentUrl.includes('vercel.com/new')) {
    console.log('[检测] 当前是 Vercel 部署页面');
    autoDeployToVercel();
  } else {
    console.log('[提示] 请在以下页面运行此脚本:');
    console.log('  1. https://github.com/new (创建仓库)');
    console.log('  2. https://vercel.com/new (部署到 Vercel)');
  }

  console.log('========================================');
}

// 自动创建 GitHub 仓库
function autoCreateGitHubRepo() {
  setTimeout(() => {
    console.log('[步骤] 填充仓库信息...');

    // 填充仓库名称
    const repoNameInput = document.querySelector('#repository[name="repository[name]"]') ||
                        document.querySelector('input[name="repository[name]"]');
    if (repoNameInput) {
      repoNameInput.value = 'embroidery-fans';
      repoNameInput.dispatchEvent(new Event('input', { bubbles: true }));
      console.log('[✓] 仓库名称: embroidery-fans');
    }

    // 确保是 Public 仓库
    const publicRadio = document.querySelector('input[value="public"]');
    if (publicRadio && !publicRadio.checked) {
      publicRadio.click();
      console.log('[✓] 仓库类型: Public');
    }

    // 取消不必要的选项
    const addReadmeCheckbox = document.querySelector('input[name="has_wiki"]');
    if (addReadmeCheckbox && addReadmeCheckbox.checked) {
      addReadmeCheckbox.click();
      console.log('[✓] 取消初始化 README');
    }

    console.log('[✓] 所有设置已完成');
    console.log('[提示] 请手动点击 "Create repository" 按钮');
    console.log('[提示] 创建后将显示推送代码的命令');

    // 添加提示按钮
    const hint = document.createElement('div');
    hint.innerHTML = `
      <div style="position: fixed; top: 20px; right: 20px; background: #2ea44f; color: white; padding: 15px; border-radius: 8px; box-shadow: 0 4px 6px rgba(0,0,0,0.1); z-index: 9999;">
        <strong>自动化脚本</strong><br>
        仓库信息已填充<br>
        <button onclick="document.querySelector('button[type=\'submit\']').click()" style="margin-top: 10px; padding: 8px 16px; background: white; border: none; border-radius: 4px; cursor: pointer; font-weight: bold;">创建仓库</button>
      </div>
    `;
    document.body.appendChild(hint);
  }, 1000);
}

// 自动部署到 Vercel
function autoDeployToVercel() {
  setTimeout(() => {
    console.log('[步骤] 准备部署...');

    // 等待仓库列表加载
    const checkRepo = setInterval(() => {
      const repoCards = document.querySelectorAll('[data-testid="repo-card"]') ||
                       document.querySelectorAll('[data-testid="grid-card"]');

      if (repoCards.length > 0) {
        clearInterval(checkRepo);

        console.log(`[✓] 找到 ${repoCards.length} 个仓库`);

        // 查找 embroidery-fans 仓库
        let targetRepo = null;
        repoCards.forEach(card => {
          const name = card.textContent || card.innerText;
          if (name.includes('embroidery-fans')) {
            targetRepo = card;
          }
        });

        if (targetRepo) {
          console.log('[✓] 找到目标仓库: embroidery-fans');

          // 高亮显示目标仓库
          targetRepo.style.border = '3px solid #2ea44f';
          targetRepo.style.boxShadow = '0 0 20px rgba(46, 164, 79, 0.5)';

          console.log('[提示] 点击下方的 "Deploy" 按钮');
          console.log('[提示] 目标仓库已用绿色边框高亮显示');

          // 添加提示
          const hint = document.createElement('div');
          hint.innerHTML = `
            <div style="position: fixed; top: 20px; right: 20px; background: #0070f3; color: white; padding: 15px; border-radius: 8px; box-shadow: 0 4px 6px rgba(0,0,0,0.1); z-index: 9999;">
              <strong>自动化脚本</strong><br>
              找到仓库: embroidery-fans<br>
              请点击该仓库卡片<br>
              然后点击 "Deploy"
            </div>
          `;
          document.body.appendChild(hint);
        } else {
          console.log('[!] 未找到 embroidery-fans 仓库');
          console.log('[提示] 请确认仓库名称是否正确');
        }
      }
    }, 1000);

    // 10秒后停止检查
    setTimeout(() => clearInterval(checkRepo), 10000);
  }, 1000);
}

// 执行部署
autoDeploy();
