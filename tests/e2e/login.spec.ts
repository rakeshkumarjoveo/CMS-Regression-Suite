import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test.describe('CMS login', () => {
  // Start from a clean, unauthenticated session instead of the shared storage state,
  // since this test's whole point is to exercise the login flow itself.
  test.use({ storageState: { cookies: [], origins: [] } });

  test('user can log in with valid credentials and land on the platform', async ({ page, baseURL }) => {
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

    await expect(page).toHaveURL(/platform\.joveo\.ai/);
  });
});
