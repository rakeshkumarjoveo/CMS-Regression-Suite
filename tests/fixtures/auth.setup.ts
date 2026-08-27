import { test as setup, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

const authFile = 'playwright/.auth/user.json';

setup('authenticate', async ({ page, baseURL }) => {
  const username = process.env.CMS_USERNAME;
  const password = process.env.CMS_PASSWORD;

  if (!username || !password) {
    throw new Error(
      'CMS_USERNAME / CMS_PASSWORD are not set. Copy .env.example to .env and fill in credentials.'
    );
  }

  const loginPage = new LoginPage(page);
  await loginPage.goto(baseURL!);
  await loginPage.login(username, password);

  // Sanity check that the session actually landed on the CMS, not still on the login page.
  await expect(page).toHaveURL(/platform\.joveo\.ai/);

  await page.context().storageState({ path: authFile });
});
