import { expect, Page } from "@playwright/test";

export default class CartPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async login(email: string, password: string) {
    await this.page.getByRole('link', { name: 'Signup / Login' }).click();
    await expect(this.page.locator('[data-qa="login-email"]')).toBeVisible();
    
    await this.page.locator('[data-qa="login-email"]').fill(email);
    await this.page.locator('[data-qa="login-password"]').fill(password);
    await this.page.locator('[data-qa="login-button"]').click();
    
    await expect(this.page.getByText(/Logged in as/)).toBeVisible();
  }

  async searchAndAddProduct(title: string, quantity: number) {
    const productsLink = this.page.getByRole('link', { name: 'Products' });
    await expect(productsLink).toBeVisible();
    await productsLink.click();
    
    // Wait for search section to be visible
    const searchInput = this.page.getByPlaceholder('Search Product');
    await expect(searchInput).toBeVisible();
    await searchInput.fill(title);
    
    const searchButton = this.page.locator('#submit_search');
    await expect(searchButton).toBeVisible();
    await searchButton.click();

    // Wait for search results and click product
    const productCard = this.page.locator('.product-image-wrapper', { 
      hasText: title 
    }).first();
    await expect(productCard).toBeVisible();
    await productCard.locator('.choose a').click();
    
    // Handle quantity and cart
    const quantityInput = this.page.locator('#quantity');
    await expect(quantityInput).toBeVisible();
    await quantityInput.clear();
    await quantityInput.fill(quantity.toString());
    
    const addToCartButton = this.page.locator('button.cart');
    await expect(addToCartButton).toBeVisible();
    await addToCartButton.click();
    
    await expect(
      this.page.getByText('Your product has been added to cart.')
    ).toBeVisible();
    
    const continueButton = this.page.getByRole('button', { name: 'Continue Shopping' });
    await expect(continueButton).toBeVisible();
    await continueButton.click();
  }

  async completeCheckout(comment: string) {
    const cartLink = this.page.locator('a[href="/view_cart"]');
    await expect(cartLink).toBeVisible();
    await cartLink.click();
    
    const checkoutButton = this.page.locator('.check_out');
    await expect(checkoutButton).toBeVisible();
    await checkoutButton.click();
    
    const commentArea = this.page.locator('textarea[name="message"]');
    await expect(commentArea).toBeVisible();
    await commentArea.fill(comment);
    
    const placeOrderButton = this.page.getByRole('button', { name: 'Place Order' });
    await expect(placeOrderButton).toBeVisible();
    await placeOrderButton.click();
    
    // Verify order review sections
    await expect(this.page.getByText('Address Details')).toBeVisible();
    await expect(this.page.getByText('Review Your Order')).toBeVisible();
  }

  async enterPaymentDetails(payment: {
    cardName: string,
    cardNumber: string,
    cvc: string,
    expMonth: string,
    expYear: string
  }) {
    const paymentForm = {
      name: this.page.locator('[data-qa="name-on-card"]'),
      number: this.page.locator('[data-qa="card-number"]'),
      cvc: this.page.locator('[data-qa="cvc"]'),
      month: this.page.locator('[data-qa="expiry-month"]'),
      year: this.page.locator('[data-qa="expiry-year"]')
    };

    await expect(paymentForm.name).toBeVisible();
    await paymentForm.name.fill(payment.cardName);
    await paymentForm.number.fill(payment.cardNumber);
    await paymentForm.cvc.fill(payment.cvc);
    await paymentForm.month.fill(payment.expMonth);
    await paymentForm.year.fill(payment.expYear);
    
    const payButton = this.page.locator('[data-qa="pay-button"]');
    await expect(payButton).toBeVisible();
    await payButton.click();
    
    await expect(
      this.page.getByText('Congratulations! Your order has been confirmed!')
    ).toBeVisible();
    
    const downloadPromise = this.page.waitForEvent('download');
    const invoiceButton = this.page.getByRole('link', { name: 'Download Invoice' });
    await expect(invoiceButton).toBeVisible();
    await invoiceButton.click();
    await downloadPromise;
  }
}