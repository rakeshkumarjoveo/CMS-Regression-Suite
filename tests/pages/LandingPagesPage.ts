import { Page, Locator, expect } from '@playwright/test';

export class LandingPagesPage {
  readonly page: Page;
  readonly navLink: Locator;
  readonly heading: Locator;
  readonly newLandingPageButton: Locator;
  readonly searchInput: Locator;

  constructor(page: Page) {
    this.page = page;
    this.navLink = page.getByText('Landing Pages', { exact: true });
    this.heading = page.getByRole('heading', { name: /Landing Pages/ });
    this.newLandingPageButton = page.getByRole('button', { name: 'Landing Page', exact: true });
    this.searchInput = page.getByPlaceholder('Search by Name');
  }

  async openFromSidebar() {
    await this.navLink.first().click();
    await this.page.waitForURL(/\/landing-pages$/);
    await expect(this.heading).toBeVisible();
  }

  async startCreate() {
    await this.newLandingPageButton.click();
    await this.page.waitForURL(/\/landing-pages\/create-new$/);
  }
}
