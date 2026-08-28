import { test, expect } from '@playwright/test';
import { LandingPagesPage } from '../pages/LandingPagesPage';
import { CreateLandingPageWizard } from '../pages/CreateLandingPageWizard';
import { uniqueName } from '../utils/unique';

test.describe('Landing Pages', () => {
  test('cancel out of the create wizard leaves no new page behind', async ({ page, baseURL }) => {
    const landingPages = new LandingPagesPage(page);
    const wizard = new CreateLandingPageWizard(page);
    const pageName = uniqueName('QA Automation Cancelled');

    await page.goto(baseURL!);
    await landingPages.openFromSidebar();
    await landingPages.startCreate();

    await wizard.enterPageName(pageName);
    await wizard.cancel();

    await page.waitForURL(/\/landing-pages$/);
    await expect(landingPages.searchInput).toBeVisible();
    await landingPages.searchInput.fill(pageName);
    await expect(page.getByText(pageName, { exact: true })).toHaveCount(0);
  });
});
