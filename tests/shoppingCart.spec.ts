// tests/shoppingCart.spec.ts
import { test } from '@playwright/test';
import { ProductsPage } from '../pages/ProductsPage';
import { CartPage } from '../pages/CartPage';

test('Add item to cart and proceed to checkout', async ({ page }) => {
  const products = new ProductsPage(page);
  const cart = new CartPage(page);

  await products.goto();
  await products.searchByName('T-Shirt');

  await products.addFirstResultToCart();
  await products.clickViewCartOnModal();

  await cart.expectHasAnyItem();
  await cart.expectItemNameContains(/T[- ]?Shirt/i);
});
