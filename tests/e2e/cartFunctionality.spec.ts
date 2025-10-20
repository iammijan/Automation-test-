import { test, expect } from "@playwright/test";
import CartPage from "../../pages/CartPage";
import { readPaymentCsv } from "../data/readPaymentCsv";

const rawPaymentData = readPaymentCsv("src/tests/data/payment.csv")[0];
const paymentData = {
  cardName: rawPaymentData.cardName,
  cardNumber: rawPaymentData.cardNumber,
  cvc: rawPaymentData.cvc,
  expMonth: rawPaymentData.expMonth,
  expYear: rawPaymentData.expYear
};

test("Shopping Cart Functionality Test", async ({ page, baseURL }) => {
  // 1. Navigate and login
  await page.goto(baseURL!);
  const cartPage = new CartPage(page);
  await cartPage.login("faizulcse@yopmail.com", "Pass@1234");

  // 2. Add product to cart
  await cartPage.searchAndAddProduct("Premium Polo T-Shirts", 2);

  // 3. Complete checkout
  await cartPage.completeCheckout("Please deliver ASAP.");

  // 4. Enter payment details and confirm order
  await cartPage.enterPaymentDetails(paymentData);

  // Optionally verify invoice download (Playwright download event)
});