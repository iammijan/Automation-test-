import { Page, expect } from '@playwright/test';
export class HomePage {
  constructor(private page: Page) {}
  async gotoHome() {
    await this.page.goto('/'); // baseURL + '/'
    await this.page.waitForLoadState('domcontentloaded');
    await expect(this.page).toHaveTitle(/Automation Exercise/i);
  }
  async openLogin() {
    await this.page.click('a[href="/login"]');
    await expect(this.page).toHaveURL(/\/login/);
  }
}
