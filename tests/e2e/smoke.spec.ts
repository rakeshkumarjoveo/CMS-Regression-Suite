import { test, expect } from '@playwright/test';

test.describe('CMS smoke', () => {
  test('authenticated session lands on the platform', async ({ page, baseURL }) => {
    await page.goto(baseURL!);
    await expect(page).toHaveURL(/platform\.joveo\.ai/);
  });
});
