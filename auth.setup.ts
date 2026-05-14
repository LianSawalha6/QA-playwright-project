import { test as setup } from "@playwright/test";
import { LoginPage } from "./pages/loginPage";
import * as dotenv from "dotenv";

dotenv.config();

const EMAIL = process.env.USER_EMAIL!;
const PASSWORD = process.env.USER_PASSWORD!;
const authFile = "playwright/.auth/user.json";

/**
 * Global setup: Log in once and save authentication state
 * This state will be reused across all tests that require authentication
 */
setup("authenticate user", async ({ page }) => {
  // Navigate to login page
  const loginPage = new LoginPage(page);
  await loginPage.gotoLoginPage();

  // Perform login
  await loginPage.login(EMAIL, PASSWORD);

  // Wait for navigation to account page
  await page.waitForURL("/account");

  // Save authentication state
  await page.context().storageState({ path: authFile });
});
