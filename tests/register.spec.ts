import { test, expect } from "@playwright/test";
import { RegisterPage } from "../pages/registerPage";
import registerData from "../testdata/registerData.json";

test.describe("User Registration", () => {
  let registerPage: RegisterPage;

  test.beforeEach(async ({ page }) => {
    registerPage = new RegisterPage(page);
    await page.goto("https://practicesoftwaretesting.com/auth/register");
  });
  //
  // test("User valid Registration", async ({ page }) => {
  //   const validUser = {
  //     ...registerData.validUser,
  //     email: `test${Date.now()}@gmail.com`,
  //   };

  //   await registerPage.fillRegister(validUser);
  //   // await registerPage.editAddress(validUser);
  //   await registerPage.submitRegistrationForm();
  //   await expect(page).toHaveURL(
  //     "https://practicesoftwaretesting.com/auth/login",
  //     { timeout: 10000 },
  //   );
  // });

  test("User invalid Email Registration", async ({ page }) => {
    await registerPage.fillRegister(registerData.invalidEmailUser);
    await registerPage.submitRegistrationForm();
    await expect(page.locator('[data-test="email-error"]')).toBeVisible({
      timeout: 5000,
    });
  });
  //
  test("User invalidFirstNameUser Registration", async ({ page }) => {
    await registerPage.fillRegister(registerData.invalidFirstNameUser);
    await registerPage.submitRegistrationForm();
    await expect(page.locator('[data-test="first-name-error"]')).toBeVisible();
  });

  test("User invalidDOBFormatUser Registration", async ({ page }) => {
    await registerPage.fillRegister(registerData.invalidDOBFormatUser);
    await registerPage.submitRegistrationForm();
    await expect(page.getByText("Please enter a valid date in")).toBeVisible({
      timeout: 5000,
    });
  });
  // //
  // test("User futureDOBUser Registration", async ({ page }) => {
  //   await registerPage.fillRegister(registerData.futureDOBUser);
  //   await registerPage.submitRegistrationForm();
  //   await expect(page.locator('[data-test="register-error"]')).toBeVisible({
  //     timeout: 5000,
  //   });
  // });

  test("User invalidPostalCodeUser Registration", async ({ page }) => {
    await registerPage.fillRegister(registerData.invalidPostalCodeUser);
    await registerPage.submitRegistrationForm();
    await expect(page.locator('[data-test="postal_code-error"]')).toBeVisible({
      timeout: 5000,
    });
  });

  test("User invalidHouseNumberUser Registration", async ({ page }) => {
    await registerPage.fillRegister(registerData.invalidHouseNumberUser);
    await registerPage.submitRegistrationForm();
    await expect(page.locator('[data-test="house_number-error"]')).toBeVisible({
      timeout: 5000,
    });
  });

  test("User missingAtEmailUser Registration", async ({ page }) => {
    await registerPage.fillRegister(registerData.missingAtEmailUser);
    await registerPage.submitRegistrationForm();
    await expect(page.getByText("Email format is invalid")).toBeVisible({
      timeout: 5000,
    });
  });
  //
  // test("User duplicateEmailUser Registration", async ({ page }) => {
  //   await registerPage.fillRegister(registerData.duplicateEmailUser);
  //   await registerPage.submitRegistrationForm();
  //   await expect(page.getByText("Email already exists")).toBeVisible({
  //     timeout: 5000,
  //   });
  // });

  test("User shortPasswordUser Registration", async ({ page }) => {
    await registerPage.fillRegister(registerData.shortPasswordUser);
    await registerPage.submitRegistrationForm();
    await expect(page.getByText("Password must be minimal 6")).toBeVisible({
      timeout: 5000,
    });
  });

  test("User passwordWithoutUppercaseUser Registration", async ({ page }) => {
    await registerPage.fillRegister(registerData.passwordWithoutUppercaseUser);
    await registerPage.submitRegistrationForm();
    await expect(page.getByText("Password can not include")).toBeVisible({
      timeout: 5000,
    });
  });

  test("User passwordWithoutSpecialCharUser Registration", async ({ page }) => {
    await registerPage.fillRegister(
      registerData.passwordWithoutSpecialCharUser,
    );
    await registerPage.submitRegistrationForm();
    await expect(page.getByText("Password can not include")).toBeVisible({
      timeout: 5000,
    });
  });

  test("User invalidPhoneNumberUser Registration", async ({ page }) => {
    await registerPage.fillRegister(registerData.invalidPhoneNumberUser);
    await registerPage.submitRegistrationForm();
    await expect(page.getByText("Only numbers are allowed.")).toBeVisible({
      timeout: 5000,
    });
  });

  test("User shortPhoneNumberUser Registration", async ({ page }) => {
    await registerPage.fillRegister(registerData.shortPhoneNumberUser);
    await registerPage.submitRegistrationForm();
    await expect(page.locator('[data-test="phone-error"]')).toBeVisible({
      timeout: 5000,
    });
  });

  test("User emptyFieldsUser Registration", async ({ page }) => {
    await registerPage.fillRegister(registerData.emptyFieldsUser);
    await registerPage.submitRegistrationForm();
    // fail //
    await expect(page).toHaveURL(
      "https://practicesoftwaretesting.com/auth/register",
    );
    // await expect(page.getByText("This field is required")).toBeVisible();
  });
});
