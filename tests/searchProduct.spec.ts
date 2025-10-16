// tests/searchProduct.spec.ts
import { test, expect } from '@playwright/test';
import { ProductsPage } from '../pages/ProductsPage';

test('Search Product by Name', async ({ page }) => {
  const products = new ProductsPage(page);
  await products.goto();
  await products.searchByName('T-Shirt');
  await expect(page.locator('.features_items .productinfo p')).toContainText(/T[- ]?Shirt/i);
});
