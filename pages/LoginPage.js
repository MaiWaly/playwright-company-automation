const { BasePage } = require('./BasePage');

class LoginPage extends BasePage {
  constructor(page) {
    super(page);
    this.usernameInput = page.getByRole('textbox', { name: 'اسم المستخدم' });
    this.passwordInput = page.getByRole('textbox', { name: 'كلمة المرور' });
    this.loginButton = page.getByRole('button', { name: 'تسجيل الدخول' });
  }

  async login(username, password) {
    await this.page.goto('/', { waitUntil: 'domcontentloaded' });
    await this.usernameInput.waitFor({ state: 'visible', timeout: 30000 });
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }
}

module.exports = { LoginPage };