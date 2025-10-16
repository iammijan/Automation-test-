import { Page, expect } from '@playwright/test';

export class CartPage {
  constructor(private page: Page) {}

  async goto() {
    await this.page.goto('/view_cart');
    await expect(this.page).toHaveURL(/\/view_cart/);
  }

  async expectHasAnyItem() {
    const rows = await this.page.locator('table#cart_info_table tbody tr').count();
    expect(rows).toBeGreaterThan(0);
  }

  async expectItemNameContains(rx: RegExp) {
    await expect(this.page.locator('.cart_description')).toContainText(rx);
  }
}
