import { Page, expect } from '@playwright/test';

export class LoginPage {
  constructor(private page: Page) {}

  async signup(name: string, email: string) {
    await expect(this.page.getByText('New User Signup!')).toBeVisible();
    await this.page.fill('input[data-qa="signup-name"]', name);
    await this.page.fill('input[data-qa="signup-email"]', email);
    await this.page.click('button[data-qa="signup-button"]');
  }

  async expectAccountInfoPage() {
    await expect(this.page.getByText('Enter Account Information')).toBeVisible();
  }
}
