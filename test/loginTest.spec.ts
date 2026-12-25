
import { test, expect } from '../fixtures/baseFixture';
import { LoginPage } from '../pages/loginPage';
import testData from '../test-data/loginData.json';

test.describe('login test', () => {
    test.beforeEach('login before every test', async ({ loginPage }) => {
        await loginPage.navigation();
    })

    Object.entries(testData).forEach(([scenerioName, scenerioData]) => {

        test(`verifying the login page ${scenerioName}`, async ({ loginPage, homepage, page }) => {

            await loginPage.loginData(scenerioData.username);
            await loginPage.passwordData(scenerioData.password)
            await loginPage.login();
            if (scenerioData.expectedOutcome == 'success') {
                expect(await homepage.title()).toBe('Swag Labs');
                expect(page.url()).toBe('https://www.saucedemo.com/inventory.html');
                expect(await loginPage.errorNote()).toBeFalsy();
            }
            else {
                expect(await loginPage.errorNote()).toBeTruthy();
                expect(await homepage.iconCart()).toBeFalsy()
                const errorText = await loginPage.errorMessageText();
                expect(errorText).toContain(scenerioData.expectedErrorMsg)
            }
        })
    })

})