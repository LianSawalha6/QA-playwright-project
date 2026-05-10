import { Page, Locator } from '@playwright/test';

export class ProductPage {
    readonly page: Page;
    readonly sortDropdown: Locator;
    readonly productCards: Locator;

    constructor(page: Page) {
        this.page = page;
        this.sortDropdown = page.locator('[data-test="sort"]');
        this.productCards = page.locator('[data-test^="product-"]');
    }

    async sortBy(value: string) {
        await this.sortDropdown.selectOption(value);
    }

    async getNames(): Promise<string[]> {
        return await this.productCards
            .locator('[data-test="product-name"]')
            .allTextContents();
    }

    async getPrices(): Promise<number[]> {

    const prices = await this.productCards
        .locator('[data-test="unit-price"]')
        .allTextContents();

    return prices.map(p => Number(p.trim()));
}
}