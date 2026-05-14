import { test, expect } from "@playwright/test";
import { LoginPage } from "../pages/loginPage";
import { CartPage } from "../pages/cartPage";

const EMAIL = process.env.USER_EMAIL!;
const PASSWORD = process.env.USER_PASSWORD!;

test.describe.serial("Remove from Cart Feature", () => {
  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.gotoLoginPage();
    await loginPage.login(EMAIL, PASSWORD);
    await expect(page).toHaveURL("/account");
    const cart = new CartPage(page);
    await cart.goToFirstProduct();
    await cart.addToCart();
    await expect(cart.successAlert).toBeVisible();
    await cart.goToSecondProduct();
    await cart.addToCart();
    await expect(cart.successAlert).toBeVisible();
  });

  test("TC01 - Remove one product from cart", async ({ page }) => {
    const cart = new CartPage(page);
    await cart.goToCart();
    await page.waitForLoadState("networkidle");
    await page.waitForTimeout(1000); // ✅ انتظار إضافي

    const rowsBefore = await cart.cartItems.count();
    console.log("rows before:", rowsBefore);

    const deleteBtn = page.locator("a.btn-danger").first();
    await deleteBtn.waitFor({ state: "visible" });
    await deleteBtn.waitFor({ state: "attached" });
    await deleteBtn.click({ force: true });
    await page.waitForTimeout(1500);
    await page.waitForLoadState("networkidle");

    const rowsAfter = await cart.cartItems.count();
    console.log("rows after:", rowsAfter);

    expect(rowsAfter).toBe(rowsBefore - 1);
  });
  test("TC02 - Remove all products and verify cart is empty", async ({
    page,
  }) => {
    const cart = new CartPage(page);
    await cart.goToCart();

    while (true) {
      const count = await page.locator("a.btn-danger").count();
      if (count === 0) break;
      await page.locator("a.btn-danger").first().click();
      await page.waitForTimeout(800);
      await page.waitForLoadState("networkidle");
    }

    await expect(page.locator("tbody tr")).toHaveCount(0);
  });

  test("TC03 - Cart badge decreases after removing product", async ({
    page,
  }) => {
    const cart = new CartPage(page);
    await cart.goToCart();

    const badgeBefore = await cart.getCartBadgeCount();
    await page.locator("a.btn-danger").first().click();
    await page.waitForTimeout(800);
    await page.waitForLoadState("networkidle");

    const badgeAfter = await cart.getCartBadgeCount();
    expect(badgeAfter).toBeLessThan(badgeBefore);
  });
});
