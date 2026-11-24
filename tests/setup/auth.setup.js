require('dotenv').config();
const { test: setup, expect } = require('@playwright/test');
const { LoginPage } = require('../../pages/LoginPage');

setup('تسجيل الدخول', async ({ page }) => {
  setup.setTimeout(90000);

  const loginPage = new LoginPage(page);
  await loginPage.login(process.env.USERNAME_VALUE, process.env.USER_PASSWORD);

  await expect(page).toHaveURL(/home/, { timeout: 30000 });
  await page.context().storageState({ path: '.auth/user.json' });
});