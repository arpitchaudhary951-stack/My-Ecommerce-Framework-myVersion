import { Locator, Page } from '@playwright/test';

export class HomePage {
    private readonly page: Page;
    private readonly cartIcon: Locator;
    private readonly sortDrop: Locator;
    private readonly totalProduct:Locator;
    private readonly productList: Locator;

    constructor(page: Page) {
        this.page = page;

        this.cartIcon = this.page.locator('.shopping_cart_link');
        this.sortDrop = this.page.locator('.product_sort_container');
        this.totalProduct = this.page.locator('.shopping_cart_badge')
        this.productList=this.page.locator(".inventory_list [class='inventory_item_name ']")
    }

    // extracting homePage Title===
    async title(): Promise<string> {
        return await this.page.title();
    }

    // verifying shopping cart is visible or not
    async iconCart():Promise<boolean>{
        return await this.cartIcon.isVisible();
    }
    // extracting the product List==
    async productNames():Promise<string[]>{
        return await this.productList.allInnerTexts();
    }
    // locating product sorting dropdown list
    async dropDown(option:string): Promise<void>{
        await this.sortDrop.selectOption(option);
    }
    // extracting value or number from the cartIcon Container
    async cartBadge():Promise<string>{
        return await this.totalProduct.innerText();
    }
}