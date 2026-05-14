import { test, expect } from '@playwright/test';
import { ProductPage } from '../pages/productPage';

test.describe('Sort Feature', () => {

    let productPage: ProductPage;

    test.beforeEach(async ({ page }) => {
        productPage = new ProductPage(page);
        await page.goto('/');
    });

    test('TC01 - Sort products A-Z', async () => {

        await productPage.sortBy('name,asc');

        const names = await productPage.getNames();

        const sorted = [...names].sort((a, b) =>
            a.localeCompare(b)
        );

        expect(names).toEqual(sorted);
    });

    test('TC02 - Sort products Price High to Low', async () => {

        await productPage.sortBy('price,desc');

        const prices = await productPage.getPrices();

        const sorted = [...prices].sort((a, b) =>
            b - a
        );

        expect(prices).toEqual(sorted);
    });

});