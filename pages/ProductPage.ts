import { Page, expect } from '@playwright/test';

export class ProductsPage {
  constructor(private page: Page) {}

  async goto() {
    await this.page.goto('/products');
    await this.page.waitForLoadState('domcontentloaded');
    await expect(this.page.locator('.features_items')).toBeVisible();
  }

  async searchByName(q: string) {
    await expect(this.page.locator('#search_product')).toBeVisible();
    await this.page.fill('#search_product', q);
    await this.page.click('#submit_search');
    await expect(this.page.getByText(/Searched Products/i)).toBeVisible();
  }

  async addFirstResultToCart() {
    const firstCard = this.page.locator('.features_items .product-image-wrapper').first();
    await firstCard.hover();
    const addBtn = firstCard.locator('a[data-product-id]').first();
    await addBtn.click();
    await expect(this.page.locator('#cartModal')).toBeVisible();
  }

  async clickViewCartOnModal() {
    await this.page.click('a:has-text("View Cart")');
  }
}
