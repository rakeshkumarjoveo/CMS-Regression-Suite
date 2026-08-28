import { Page, Locator } from '@playwright/test';

export class CreateLandingPageWizard {
  readonly page: Page;
  readonly pageNameInput: Locator;
  readonly getStartedButton: Locator;
  readonly blankTemplateOption: Locator;
  readonly cancelButton: Locator;
  readonly generateWithAiButton: Locator;
  readonly aiPromptInput: Locator;
  readonly aiSubmitButton: Locator;
  readonly aiInvalidPromptWarning: Locator;

  constructor(page: Page) {
    this.page = page;
    this.pageNameInput = page.getByRole('textbox').first();
    this.getStartedButton = page.getByRole('button', { name: 'Get Started' });
    this.blankTemplateOption = page.getByText('Blank Template', { exact: true });
    this.cancelButton = page.getByRole('button', { name: 'Cancel' });
    this.generateWithAiButton = page.getByRole('button', { name: 'Generate with AI' });
    this.aiPromptInput = page.getByPlaceholder("Describe what you'd like to create");
    // The submit control next to the prompt box is an icon-only button (no accessible name).
    this.aiSubmitButton = page.locator('button:has(svg.lucide-arrow-right)');
    this.aiInvalidPromptWarning = page.getByRole('alert');
  }

  async cancel() {
    await this.cancelButton.click();
  }

  async enterPageName(name: string) {
    await this.pageNameInput.fill(name);
  }

  async continueToTemplateStep() {
    await this.getStartedButton.click();
  }

  async selectBlankTemplate() {
    await this.blankTemplateOption.click();
    // Editor URL is /landing-pages/site/<uuid>, assigned once the new site is provisioned.
    await this.page.waitForURL(/\/landing-pages\/site\/[0-9a-f-]{36}$/, { timeout: 30_000 });
  }

  /** Runs the full create flow with a unique page name and returns the created site's URL. */
  async createBlankLandingPage(name: string): Promise<string> {
    await this.enterPageName(name);
    await this.continueToTemplateStep();
    await this.selectBlankTemplate();
    return this.page.url();
  }

  async openAiGeneration() {
    await this.continueToTemplateStep();
    await this.generateWithAiButton.click();
  }

  async selectSuggestionPrompt(promptText: string) {
    await this.page.getByText(promptText, { exact: true }).click();
  }

  async submitAiPrompt(prompt?: string) {
    if (prompt) {
      await this.aiPromptInput.fill(prompt);
    }
    await this.aiSubmitButton.click();
  }

  /** AI generation typically takes 2-3 minutes; caller should raise the test timeout accordingly. */
  async waitForAiGenerationComplete(): Promise<string> {
    await this.page.waitForURL(/\/landing-pages\/site\/[0-9a-f-]{36}$/, { timeout: 4 * 60_000 });
    return this.page.url();
  }

  /** Runs the full AI-generation flow with a unique page name and prompt, returning the created site's URL. */
  async createLandingPageWithAi(name: string, prompt: string): Promise<string> {
    await this.enterPageName(name);
    await this.openAiGeneration();
    await this.submitAiPrompt(prompt);
    return this.waitForAiGenerationComplete();
  }
}
