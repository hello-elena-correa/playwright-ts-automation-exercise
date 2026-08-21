import { Page, Locator } from "@playwright/test";
import { SignUpUser } from "../types/SignUpUser.js"; 

export class SignUpPage {
    readonly titleMrRadio: Locator;
    readonly titleMrsRadio: Locator;
    readonly name: Locator;
    readonly email: Locator;
    readonly password: Locator;
    readonly birthDateDayDropdown: Locator;
    readonly birthDateMonthDropdown: Locator;
    readonly birthDateYearDropdown: Locator;
    readonly newsletterSignUpCheck: Locator;
    readonly specialOfferCheck: Locator;
    readonly firstName: Locator;
    readonly lastName: Locator;
    readonly company: Locator;
    readonly address1: Locator;
    readonly address2: Locator;
    readonly countryDropdown: Locator;
    readonly state: Locator;
    readonly city: Locator;
    readonly zipcode: Locator;
    readonly mobileNumber: Locator;
    readonly createAccountBtn: Locator;

    constructor(private page: Page) {
        this.titleMrRadio = page.locator('#id_gender1');
        this.titleMrsRadio = page.locator('#id_gender2');
        this.name = page.locator('[data-qa="name"]');
        this.email = page.locator('[data-qa="email"]');
        this.password = page.locator('[data-qa="password"]');
        this.birthDateDayDropdown = page.locator('[data-qa="days"]');
        this.birthDateMonthDropdown = page.locator('[data-qa="months"]');
        this.birthDateYearDropdown = page.locator('[data-qa="years"]');
        this.newsletterSignUpCheck = page.locator('#newsletter');
        this.specialOfferCheck = page.locator('#optin');
        this.firstName = page.locator('[data-qa="first_name"]');
        this.lastName = page.locator('[data-qa="last_name"]');
        this.company = page.locator('[data-qa="company"]');
        this.address1 = page.locator('[data-qa="address"]');
        this.address2 = page.locator('[data-qa="address2"]');
        this.countryDropdown = page.locator('[data-qa="country"]');
        this.state = page.locator('[data-qa="state"]');
        this.city = page.locator('[data-qa="city"]');
        this.zipcode = page.locator('[data-qa="zipcode"]');
        this.mobileNumber = page.locator('[data-qa="mobile_number"]');
        this.createAccountBtn = page.locator('[data-qa="create-account"]');
    }

    async signUp(user: SignUpUser) {
        if (user.title) {
            if (user.title === 'Mr') {
                await this.titleMrRadio.check()
            } else {
                await this.titleMrsRadio.check()
            }
        }
        await this.name.fill(user.name);
        await this.password.fill(user.password);
        if (user.dateOfBirth) {
            await this.birthDateDayDropdown.selectOption(user.dateOfBirth.day);
            await this.birthDateMonthDropdown.selectOption(user.dateOfBirth.month);
            await this.birthDateYearDropdown.selectOption(user.dateOfBirth.year);

        }
        if (user.newsletterSignUpCheck) {
            await this.newsletterSignUpCheck.check();
        }
        if (user.specialOfferCheck) {
            await this.specialOfferCheck.check();
        }
        await this.firstName.fill(user.firstName);
        await this.lastName.fill(user.lastName);
        if (user.company) {
            await this.company.fill(user.company);
        }
        await this.address1.fill(user.address1);
        if (user.address2) {
            await this.address2.fill(user.address2);
        }
        await this.countryDropdown.selectOption(user.country);
        await this.state.fill(user.state);
        await this.city.fill(user.city);
        await this.zipcode.fill(user.zipcode);
        await this.mobileNumber.fill(user.mobileNumber);
        await this.createAccountBtn.click();
    }
} 
