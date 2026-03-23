// GitHub 自动注册脚本
// 在 https://github.com/signup 页面的 Console 中运行

function autoRegisterGitHub() {
  // 随机生成用户信息
  const random = Math.floor(Math.random() * 100000);
  const username = `embroidery${random}`;
  const password = `P@ssw0rd${random}!`;
  const email = `embroidery${random}@temp-mail.org`;
  const fullname = 'Embroidery Fan';

  console.log('========================================');
  console.log('  GitHub 自动注册脚本');
  console.log('========================================');
  console.log('生成的账号信息:');
  console.log(`  用户名: ${username}`);
  console.log(`  密码: ${password}`);
  console.log(`  邮箱: ${email}`);
  console.log('========================================');

  // 等待页面加载
  setTimeout(() => {
    // 填充表单
    const emailInput = document.querySelector('#email') || document.querySelector('input[type="email"]');
    const passwordInput = document.querySelector('#password') || document.querySelector('input[type="password"]');
    const usernameInput = document.querySelector('#login') || document.querySelector('input[name="login"]');

    if (emailInput) {
      emailInput.value = email;
      emailInput.dispatchEvent(new Event('input', { bubbles: true }));
      console.log('[✓] 已填充邮箱');
    }

    if (passwordInput) {
      passwordInput.value = password;
      passwordInput.dispatchEvent(new Event('input', { bubbles: true }));
      console.log('[✓] 已填充密码');
    }

    if (usernameInput) {
      usernameInput.value = username;
      usernameInput.dispatchEvent(new Event('input', { bubbles: true }));
      console.log('[✓] 已填充用户名');
    }

    console.log('[✓] 所有字段已填充,请手动点击 "Create account" 按钮');
    console.log('[提示] 如果有验证码,需要手动输入');
  }, 2000);

  // 返回账号信息供保存
  return {
    username,
    password,
    email,
    fullname
  };
}

// 执行注册
const accountInfo = autoRegisterGitHub();

// 复制到剪贴板
navigator.clipboard.writeText(JSON.stringify(accountInfo, null, 2)).then(() => {
  console.log('[✓] 账号信息已复制到剪贴板');
});

console.log('\n账号信息 JSON:');
console.log(JSON.stringify(accountInfo, null, 2));
