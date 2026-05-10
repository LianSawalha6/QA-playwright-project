import { test, expect } from "@playwright/test";
import { RegisterPage } from "../pages/registerPage";
import registerData from "../testdata/registerData.json";

test.describe("User Registration", () => {
  let registerPage: RegisterPage;

  test.beforeEach(async ({ page }) => {
    registerPage = new RegisterPage(page);
    await page.goto("https://practicesoftwaretesting.com/auth/register");
  });

  test("User valid Registration", async ({ page }) => {
    const uniqueEmail = `testuser_${Date.now()}@example.com`;
    const validUser = { ...registerData.validUser, email: uniqueEmail };

    await registerPage.fillRegister(validUser);
    await registerPage.submitRegistrationForm();

    await page.waitForTimeout(2000);
    await expect(page).toHaveURL(
      "https://practicesoftwaretesting.com/auth/login",
    );
  });

  test("User invalid Email Registration", async ({ page }) => {
    await registerPage.fillRegister(registerData.invalidEmailUser);
    await registerPage.submitRegistrationForm();

    await expect(page.locator('[data-test="email-error"]')).toBeVisible({
      timeout: 5000,
    });
  });

  test("User invalidDOBFormat User Registration", async ({ page }) => {
    await registerPage.fillRegister(registerData.invalidDOBFormatUser);
    await registerPage.submitRegistrationForm();

    await expect(page.getByText("Please enter a valid date in")).toBeVisible({
      timeout: 5000,
    });
  });

  test("User invalidPostalCode User Registration", async ({ page }) => {
    await registerPage.fillRegister(registerData.invalidPostalCodeUser);
    await registerPage.submitRegistrationForm();
    await expect(page).toHaveURL(
      "https://practicesoftwaretesting.com/auth/register",
    );
  });

  test("User duplicateEmail User Registration", async ({ page }) => {
    await registerPage.fillRegister(registerData.duplicateEmailUser);
    await registerPage.submitRegistrationForm();

    await expect(
      page.getByText("A customer with this email address already exists."),
    ).toBeVisible({
      timeout: 5000,
    });
  });

  test("User shortPassword User Registration", async ({ page }) => {
    await registerPage.fillRegister(registerData.shortPasswordUser);
    await registerPage.submitRegistrationForm();

    await expect(page.getByText("Password must be minimal 6")).toBeVisible({
      timeout: 5000,
    });
  });

  test("User passwordWithoutUppercase User Registration", async ({ page }) => {
    await registerPage.fillRegister(registerData.passwordWithoutUppercaseUser);
    await registerPage.submitRegistrationForm();

    await expect(page.getByText("Password can not include")).toBeVisible({
      timeout: 5000,
    });
  });

  test("User invalidPhoneNumber User Registration", async ({ page }) => {
    await registerPage.fillRegister(registerData.invalidPhoneNumberUser);
    await registerPage.submitRegistrationForm();

    await expect(page.getByText("Only numbers are allowed.")).toBeVisible({
      timeout: 5000,
    });
  });

  test("User emptyFields User Registration", async ({ page }) => {
    await registerPage.fillRegister(registerData.emptyFieldsUser);
    await registerPage.submitRegistrationForm();
    await expect(page.locator('[data-test="first-name-error"]')).toBeVisible();
  });
});
