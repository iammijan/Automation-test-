import { expect, Page } from "@playwright/test";

export default class ProductPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async gotoProductsPage() {
    await this.page.getByRole('link', { name: 'Products' }).click();
    // Wait for products page to load
    await expect(this.page.getByRole('heading', { name: 'ALL PRODUCTS' })).toBeVisible();
  }

  async searchProduct(title: string) {
    // Wait for search input and fill
    const searchInput = this.page.getByPlaceholder('Search Product');
    await expect(searchInput).toBeVisible();
    await searchInput.fill(title);

    // Use a more specific selector for the search button
    const searchButton = this.page.locator('#submit_search');
    await expect(searchButton).toBeVisible();
    await searchButton.click();

    // Wait for search results
    await this.page.waitForLoadState('networkidle');
  }

  async viewProduct(title: string) {
    // Wait for product link and click
    const productLink = this.page.getByRole('link', { name: new RegExp(title, 'i') });
    await expect(productLink).toBeVisible();
    await productLink.click();
  }

  async verifyProductDetails(title: string, price: string) {
    await expect(this.page.getByText(title)).toBeVisible();
    await expect(this.page.getByText(price)).toBeVisible();
  }
}