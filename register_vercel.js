// Vercel 自动注册脚本
// 在 https://vercel.com/signup 页面的 Console 中运行

function autoRegisterVercel() {
  console.log('========================================');
  console.log('  Vercel 自动注册脚本');
  console.log('========================================');
  console.log('[提示] Vercel 推荐使用 GitHub 账号登录');
  console.log('[提示] 请先完成 GitHub 注册,然后点击 "Continue with GitHub"');
  console.log('========================================');

  // 等待页面加载
  setTimeout(() => {
    // 查找 GitHub 登录按钮
    const githubButton = document.querySelector('button[data-provider="github"]') ||
                        document.querySelector('[title="Continue with GitHub"]') ||
                        Array.from(document.querySelectorAll('button')).find(btn =>
                          btn.textContent.includes('GitHub') || btn.textContent.includes('Continue with GitHub')
                        );

    if (githubButton) {
      console.log('[✓] 找到 GitHub 登录按钮');
      console.log('[提示] 点击下方按钮将跳转到 GitHub 授权页面');
      console.log('[提示] 请在 GitHub 页面确认授权');

      // 创建一个自动点击提示
      const hint = document.createElement('div');
      hint.innerHTML = `
        <div style="position: fixed; top: 20px; right: 20px; background: #4CAF50; color: white; padding: 15px; border-radius: 8px; box-shadow: 0 4px 6px rgba(0,0,0,0.1); z-index: 9999;">
          <strong>自动化脚本</strong><br>
          点击按钮跳转 GitHub 授权<br>
          <button onclick="this.parentElement.parentElement.querySelector('button[data-provider=\"github\"]').click()" style="margin-top: 10px; padding: 8px 16px; background: white; border: none; border-radius: 4px; cursor: pointer; font-weight: bold;">点击跳转</button>
        </div>
      `;
      document.body.appendChild(hint);
    } else {
      console.log('[!] 未找到 GitHub 登录按钮,请手动查找');
    }
  }, 2000);
}

// 执行注册
autoRegisterVercel();

console.log('\n[✓] Vercel 注册脚本已加载');
console.log('[提示] 请使用刚刚注册的 GitHub 账号登录');
