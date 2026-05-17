import { test, expect } from "@playwright/test";
import { CartPage } from "../pages/cartPage";

test.describe("Add to Cart Feature", () => {
  test.beforeEach(async ({ page }) => {
    // Navigate to account page to ensure authenticated state is active
    await page.goto("/account");
    await expect(page).toHaveURL("/account");
  });

  test.afterEach(async ({ page }) => {
    await page.goto("/checkout");
    await page.waitForTimeout(1000);

    while (true) {
      const count = await page.locator("a.btn-danger").count();
      if (count === 0) break;
      try {
        await page.locator("a.btn-danger").first().click();
      } catch {}
      await page.waitForTimeout(1500);
    }
  });

  test("TC01 - Add one item to cart and verify success alert", async ({
    page,
  }) => {
    const cart = new CartPage(page);
    await cart.goToSecondProduct();
    await cart.addToCart();
    await expect(cart.successAlert).toBeVisible({ timeout: 10000 });
  });


  test("TC02 - Cart badge updates after adding item", async ({ page }) => {
    const cart = new CartPage(page);
    await cart.goToSecondProduct();
    await cart.addToCart();
    await expect(cart.successAlert).toBeVisible({ timeout: 10000 });
    await expect(cart.cartBadge).toBeVisible();
    const count = await cart.getCartBadgeCount();
    expect(count).toBeGreaterThan(0);
  });

  test("TC03 - Add two different products and verify both in cart", async ({
    page,
  }) => {
    const cart = new CartPage(page);
    await cart.goToSecondProduct();
    await cart.addToCart();
    await expect(cart.successAlert).toBeVisible();

    await cart.goToFirstProduct();
    await cart.addToCart();
    await expect(cart.successAlert).toBeVisible();

    await cart.goToCart();
    await expect(cart.cartItems).toHaveCount(2);
  });

  test("TC04 - Adding same product twice increases quantity not rows", async ({
    page,
  }) => {
    const cart = new CartPage(page);
    await cart.goToSecondProduct();
    await cart.addToCart();
    await expect(cart.successAlert).toBeVisible();
    await cart.goToSecondProduct();
    await cart.addToCart();
    await expect(cart.successAlert).toBeVisible();
    await cart.goToCart();
    await expect(cart.cartItems).toHaveCount(1);
  });
  test("TC05 - Add to cart button is disabled for out of stock product", async ({
    page,
  }) => {
    await page.goto("/");

    const outOfStockLabel = page.getByText("Out of stock").first();

    if ((await outOfStockLabel.count()) === 0) {
      await page.goto("/?page=2");
    }

    await outOfStockLabel.first().click();

    await expect(
      page.locator('button[data-test="add-to-cart"]'),
    ).toBeDisabled();
  });
});