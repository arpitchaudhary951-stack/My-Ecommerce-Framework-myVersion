import { test as base, expect } from '@playwright/test';
import { LoginPage } from '../pages/loginPage';
import { HomePage } from '../pages/homePage';

type baseFixture = {
    loginPage: LoginPage;
    homepage:HomePage;
}

export const test = base.extend<baseFixture>({
    loginPage: async ({ page }, use) => {
        const loginPage = new LoginPage(page);
        await use(loginPage);
    },
    homepage:async({page},use)=>{
    const homepage=new HomePage(page);
    await use(homepage);
    }
});
export {expect};