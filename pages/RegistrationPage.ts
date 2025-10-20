import { expect, Page } from "@playwright/test";

export default class RegistrationPage {
    readonly page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    // Step 1 fields
    nameField = () => this.page.getByRole('textbox', { name: 'Name' });
    emailField = () => this.page.locator('form').filter({ hasText: 'Signup' }).getByPlaceholder('Email Address');
    signUpBtn = () => this.page.getByRole('button', { name: 'Signup' });

    // Step 2 fields
    titleMrRadio = () => this.page.locator('input[type="radio"][value="Mr"]');
    titleMrsRadio = () => this.page.locator('input[type="radio"][value="Mrs"]');
    passwordField = () => this.page.locator('input[type="password"]');
    daySelect = () => this.page.locator('select#days');
    monthSelect = () => this.page.locator('select#months');
    yearSelect = () => this.page.locator('select#years');
    newsletterCheckbox = () => this.page.locator('input[type="checkbox"][name="newsletter"]');
    offersCheckbox = () => this.page.locator('input[type="checkbox"][name="optin"]');

    // Address fields
    firstNameField = () => this.page.locator('input[name="first_name"]');
    lastNameField = () => this.page.locator('input[name="last_name"]');
    companyField = () => this.page.locator('input[name="company"]');
    address1Field = () => this.page.locator('input[name="address1"]');
    address2Field = () => this.page.locator('input[name="address2"]');
    countrySelect = () => this.page.locator('select[name="country"]');
    stateField = () => this.page.locator('input[name="state"]');
    cityField = () => this.page.locator('input[name="city"]');
    zipcodeField = () => this.page.locator('input[name="zipcode"]');
    mobileField = () => this.page.locator('input[name="mobile_number"]');

    createAccountBtn = () => this.page.getByRole('button', { name: /create account/i });
    accountCreatedMsg = () => this.page.getByRole('heading', { name: /account created/i });
    continueBtn = () => this.page.getByRole('link', { name: /continue/i });
    loggedInAs = (username: string) => this.page.getByText(new RegExp(`Logged in as\\s*${username}`, 'i'));

    async visit(url: string) {
        await this.page.goto(url);
        await expect(this.page.getByRole('link', { name: 'Website for automation' })).toBeVisible();
        await expect(this.page.getByRole('link', { name: ' Home' })).toBeVisible();
        await expect(this.page.getByRole('heading', { name: 'AutomationExercise' })).toBeVisible();
    }

    async regWithCredentials(name: string, email: string) {
        await expect(this.page.getByRole('heading', { name: 'New User Signup!' })).toBeVisible();
        await expect(this.nameField()).toBeVisible();
        await this.nameField().fill(name);
        await expect(this.emailField()).toBeVisible();
        await this.emailField().fill(email);
        await expect(this.signUpBtn()).toBeVisible();
        await this.signUpBtn().click();
    }

    async fillAccountDetails(details: {
        title: 'Mr' | 'Mrs',
        password: string,
        day: string,
        month: string,
        year: string,
        newsletter?: boolean,
        offers?: boolean
    }) {
        // Wait for account info form
        await expect(this.page.getByRole('heading', { name: /enter account information/i })).toBeVisible();

        if (details.title === 'Mr') {
            await this.titleMrRadio().check();
        } else {
            await this.titleMrsRadio().check();
        }
        await this.passwordField().fill(details.password);
        await this.daySelect().selectOption(details.day);
        await this.monthSelect().selectOption(details.month);
        await this.yearSelect().selectOption(details.year);

        if (details.newsletter) await this.newsletterCheckbox().check();
        if (details.offers) await this.offersCheckbox().check();
    }

    async fillAddressDetails(details: {
        firstName: string,
        lastName: string,
        company: string,
        address1: string,
        address2: string,
        country: string,
        state: string,
        city: string,
        zipcode: string,
        mobile: string
    }) {
        await this.firstNameField().fill(details.firstName);
        await this.lastNameField().fill(details.lastName);
        await this.companyField().fill(details.company);
        await this.address1Field().fill(details.address1);
        await this.address2Field().fill(details.address2);
        await this.countrySelect().selectOption(details.country);
        await this.stateField().fill(details.state);
        await this.cityField().fill(details.city);
        await this.zipcodeField().fill(details.zipcode);
        await this.mobileField().fill(details.mobile);
    }

    async submitAndValidateAccountCreation(username: string) {
        await this.createAccountBtn().click();
        await expect(this.accountCreatedMsg()).toBeVisible();
        await this.continueBtn().click();
        await expect(this.loggedInAs(username)).toBeVisible();
    }
}