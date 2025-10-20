import { test, expect } from "@playwright/test";
import ProductPage from "../../pages/ProductPage";
import { readProductsCsv } from "../data/readCsv";

const products = readProductsCsv("src/tests/data/products.csv");

test.describe("Product Search Tests", () => {
  test.beforeEach(async ({ page, baseURL }) => {
    await page.goto(baseURL!);
    await expect(page.getByRole('link', { name: 'Home' })).toBeVisible();
  });

  for (const { title, price } of products) {
    test(`Search Product: ${title}`, async ({ page }) => {
      const productPage = new ProductPage(page);
      
      // Navigate to products page
      await productPage.gotoProductsPage();

      // Search for product
      await productPage.searchProduct(title);

      // View product details
      await productPage.viewProduct(title);

      // Verify product details
      await productPage.verifyProductDetails(title, price);
    });
  }
});