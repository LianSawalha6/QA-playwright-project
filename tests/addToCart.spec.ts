import { test, expect } from "@playwright/test";
import { LoginPage } from "../pages/loginPage";
import { CartPage } from "../pages/cartPage";

// const PRODUCT_1 = process.env.PRODUCT_URL_1!;
// const PRODUCT_2 = process.env.PRODUCT_URL_2!;
// const PRODUCT_3 = process.env.PRODUCT_URL_3!;
const EMAIL = process.env.USER_EMAIL!;
const PASSWORD = process.env.USER_PASSWORD!;

test.describe("Add to Cart Feature", () => {
  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.gotoLoginPage();
    await loginPage.login(EMAIL, PASSWORD);
    await expect(page).toHaveURL("/account");
  });

  test.afterEach(async ({ page }) => {
    await page.goto("/checkout");
    await page.waitForTimeout(6000);

    while (true) {
      const count = await page.locator("a.btn-danger").count();
      if (count === 0) break;
      await page.locator("a.btn-danger").first().click();
      await page.waitForTimeout(6000);
      await page.waitForLoadState("networkidle");
    }
  });

  test("TC01 - Add one item to cart and verify success alert", async ({
    page,
  }) => {
    const cart = new CartPage(page);
    await cart.goToSecondProduct();
    await cart.addToCart();
    await expect(cart.successAlert).toBeVisible();
  });

  // test("TC02 - Add item with quantity 2 and verify success alert", async ({
  //   page,
  // }) => {
  //   console.log("PRODUCT_1 value:", PRODUCT_1);
  //   console.log("PRODUCT_1 value:", PRODUCT_1);
  //   const cart = new CartPage(page);
  //   await cart.goToProduct(PRODUCT_1);
  //   await cart.setQuantity(2);
  //   await cart.addToCart();
  //   await expect(cart.successAlert).toBeVisible();
  // });

  test("TC03 - Cart badge updates after adding item", async ({ page }) => {
    const cart = new CartPage(page);
    await cart.goToSecondProduct();
    await cart.addToCart();
    await expect(cart.successAlert).toBeVisible({ timeout: 10000 });
    await expect(cart.cartBadge).toBeVisible();
    const count = await cart.getCartBadgeCount();
    expect(count).toBeGreaterThan(0);
  });

  test("TC04 - Add two different products and verify both in cart", async ({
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

  test("TC05 - Adding same product twice increases quantity not rows", async ({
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
  test("TC06 - Add to cart button is disabled for out of stock product", async ({
    page,
  }) => {
    // روح الهوم وفلتر by availability
    await page.goto("/");

    // دور على أي منتج عنده "Out of stock" label
    const outOfStockLabel = page.getByText("Out of stock").first();

    // إذا ما في out of stock على الهوم، روح على صفحة ثانية
    if ((await outOfStockLabel.count()) === 0) {
      await page.goto("/?page=2");
    }

    // اضغط على المنتج
    await outOfStockLabel.first().click();

    // تأكد إن الزر disabled
    await expect(
      page.locator('button[data-test="add-to-cart"]'),
    ).toBeDisabled();
  });
});
