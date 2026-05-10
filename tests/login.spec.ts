import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/loginPage';

import loginData from '../testdata/loginData.json';

test.describe('Login Feature', () => {

    let loginPage: LoginPage;

    test.beforeEach(async ({ page }) => {

        loginPage = new LoginPage(page);

        await loginPage.gotoLoginPage();
    });

    for (const data of loginData) {

        test(data.title, async ({ page }) => {

            await loginPage.login(
                data.email,
                data.password
            );
            await page.waitForTimeout(3000);
console.log(await page.content());

            if (data.valid) {

                await expect(page).toHaveURL(
                    'https://practicesoftwaretesting.com/account'
                );

            } else {

                await expect(
                    page.locator('body')
                ).toContainText(data.expectedMessage ?? '');
            }
        });
    }
});