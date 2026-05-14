import { test, expect } from "@playwright/test";
import { RegisterPage } from "../pages/registerPage";
import registerData from "../testdata/registerData.json";

test.describe("User Registration", () => {

  let registerPage: RegisterPage;

  test.beforeEach(async ({ page }) => {
    registerPage = new RegisterPage(page);

    await page.goto(
      "/auth/register"
    );
  });

  for (const data of registerData) {

    test(data.title, async ({ page }) => {

      let userData = data;

      // Generate unique email for valid registration
      if (data.valid) {

        const uniqueEmail =
          `testuser_${Date.now()}@example.com`;

        userData = {
          ...data,
          email: uniqueEmail,
        };
      }

      await registerPage.fillRegister(userData);

      await registerPage.submitRegistrationForm();

      await page.waitForTimeout(2000);

      // Valid case
      if (data.valid) {

        await expect(page).toHaveURL(
          data.expectedUrl
        );

      } else {

        // Error locator
        if (data.expectedError) {

          await expect(
            page.locator(
              `[data-test="${data.expectedError}"]`
            )
          ).toBeVisible({
            timeout: 5000,
          });

        }

        // Error message
        else if (data.expectedMessage) {

          await expect(
            page.getByText(data.expectedMessage)
          ).toBeVisible({
            timeout: 5000,
          });

        }

        // URL validation
        else if (data.expectedUrl) {

          await expect(page).toHaveURL(
            data.expectedUrl
          );
        }
      }
    });
  }
});