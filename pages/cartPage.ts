import { Page, Locator } from "@playwright/test";

export class CartPage {
  readonly page: Page;
  readonly addToCartButton: Locator;
  readonly successAlert: Locator;
  readonly quantityInput: Locator;
  readonly cartIcon: Locator;
  readonly cartBadge: Locator;
  readonly cartItems: Locator;
  readonly cartTotal: Locator;
  readonly deleteButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.addToCartButton = page.locator('[data-test="add-to-cart"]');
    this.deleteButton = page.locator("a.btn-danger");
    this.successAlert = page
      .getByRole("alert")
      .filter({ hasText: "Product added to shopping" });
    this.quantityInput = page.locator('[data-test="product-quantity"]');
    this.cartIcon = page.locator('[data-test="nav-cart"]');
    this.cartBadge = page.locator('[data-test="cart-quantity"]');
    this.cartItems = page.locator("tbody tr");
    this.cartTotal = page.locator('[data-test="cart-total"]');
  }
  async goToFirstProduct() {
    await this.page.goto("/");
    await this.page.locator('[data-test="product-name"]').first().click();
  }

  async goToSecondProduct() {
    await this.page.goto("/");
    await this.page.locator('[data-test="product-name"]').nth(1).click();
  }
  async goToProduct(path: string) {
    await this.page.goto(path);
  }

  async goToCart() {
    await this.page.goto("/checkout");
  }

  async addToCart() {
  await this.addToCartButton.click();
  await this.successAlert.waitFor({ state: "visible", timeout: 10000 });
}

  async setQuantity(quantity: number) {
    await this.quantityInput.clear();
    await this.quantityInput.fill(String(quantity));
  }

  async getCartBadgeCount(): Promise<number> {
    const text = await this.cartBadge.textContent();
    return parseInt(text?.trim() || "0");
  }
}
