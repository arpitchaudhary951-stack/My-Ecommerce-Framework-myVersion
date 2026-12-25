import { Locator, Page } from '@playwright/test';

export class LoginPage {
    private readonly page: Page;
    private readonly usernameField: Locator
    private readonly password: Locator
    private readonly loginButton: Locator
    private readonly errorMessage: Locator
    

    constructor(page: Page) {
        this.page = page;
        this.usernameField = this.page.getByPlaceholder('Username');
        this.password = this.page.getByPlaceholder('Password');
        this.loginButton = this.page.getByRole('button', { name: 'Login' });
        this.errorMessage = this.page.getByRole('alert');
    }

    // now we have to make the methods===

    // navigation of the page
    async navigation(){
        await this.page.goto('/')
    }

    // enter username==
    async loginData(username: string): Promise<void> {
        await this.usernameField.fill(username)
    }
    // enter password===
    async passwordData(pass: string): Promise<void> {
        await this.password.fill(pass)
    }
    // click on login Button
    async login(): Promise<void> {
        await this.loginButton.click();
    }
    // check whether there is invalid username or password entered is their any error message on ui
    async errorNote(): Promise<boolean> {
        return await this.errorMessage.isVisible()
    }

    async errorMessageText():Promise<string>{
        return await this.errorMessage.innerText();
    }
}