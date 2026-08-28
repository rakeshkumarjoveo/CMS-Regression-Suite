import { test, expect } from '@playwright/test';
import { LandingPagesPage } from '../pages/LandingPagesPage';
import { CreateLandingPageWizard } from '../pages/CreateLandingPageWizard';
import { uniqueName } from '../utils/unique';

test.describe('Landing Pages', () => {
  test('create a new landing page from a blank template', async ({ page, baseURL }) => {
    const landingPages = new LandingPagesPage(page);
    const wizard = new CreateLandingPageWizard(page);
    const pageName = uniqueName('QA Automation');

    await page.goto(baseURL!);
    await landingPages.openFromSidebar();
    await landingPages.startCreate();

    const siteUrl = await wizard.createBlankLandingPage(pageName);

    expect(siteUrl).toMatch(/\/landing-pages\/site\/[0-9a-f-]{36}$/);
  });
});
