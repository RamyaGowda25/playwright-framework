import { Page, Locator, expect, FrameLocator } from '@playwright/test';
//import { link } from 'node:fs';

export class PayMyBillCard {
    readonly page: Page;
    readonly payMyBillLink: Locator;
    readonly payMyBillPage: Locator;
    readonly CreditCardLink: Locator;
    readonly payWithCardPage: Locator;
    readonly enterCardNumber: Locator;
    readonly clickContinueButton: Locator;
    readonly paywithCreditCard: Locator;
    readonly cardNumberFrame: FrameLocator;
    readonly cardNameFrame: FrameLocator;
    readonly expiryFrame: FrameLocator;
    readonly cvvFrame: FrameLocator;
    readonly amountFrame: FrameLocator;

    //Creating Constructor  
    constructor(page: Page) {
        this.page = page;
        this.payMyBillLink = page.getByRole('link', { name: 'Pay my bill', description: 'Pay my bill' });
        this.payMyBillPage = page.getByRole('heading', { name: 'Pay my bill. Easy & secure.' });
        this.CreditCardLink = page.getByRole('link', { name: 'Credit Card Mastercard, Visa' })
        this.payWithCardPage = page.getByRole('heading', { name: 'Pay with credit card' });
        this.enterCardNumber = page.getByRole('spinbutton', { name: 'digit account number' });
        this.clickContinueButton = page.getByRole('button', { name: 'Continue' });
        this.paywithCreditCard = page.getByText('Pay with credit card');
        this.cardNumberFrame = page.frameLocator('#braintree-hosted-field-number');
        this.cardNameFrame = page.frameLocator('#braintree-hosted-field-cardholder-name');
        this.expiryFrame = page.frameLocator('#braintree-hosted-field-expirationDate');
        this.cvvFrame = page.frameLocator('#braintree-hosted-field-cvv');
        this.amountFrame = page.frameLocator('.js-form-item.form-item.form-type-number');
    }
    //Navigate to the URL
    // async navigateToApplication() 
    // {
    //     await this.page.goto('https://preprod.engie.com.au/', {
    //         waitUntil: 'domcontentloaded',
    //         timeout: 180000
    //     });
    // }
    //Click on the Pay My Bill Link
    async clickPayMyBill() {
        await this.page.keyboard.press('PageDown');
        //await this.page.pause();
        await this.payMyBillLink.click();
    }
    async clickOnCreditCard() {
        await this.payMyBillPage.waitFor({
            state: 'visible',
            timeout: 20000
        });
        await this.CreditCardLink.click();
        await this.payWithCardPage.waitFor({
            state: 'visible',
            timeout: 20000
        });
    }
    async enterAccountNumber(
        accountNumber: string
        // cardNumber: string,
        // cardName: string,
        // expiry: string,
        // cvv: string,
        // amount: string
    ) {
        await this.enterCardNumber.fill(accountNumber);
        await this.clickContinueButton.click();
        // console.log('Please complete CAPTCHA manually');
        // await expect(this.paywithCreditCard)
        //     .toBeVisible({
        //         timeout: 300000
        //     });
        // await this.clickContinueButton.click();
        // await this.cardNumberFrame.locator('#credit-card-number').fill(cardNumber);
        // await this.cardNameFrame.locator('#cardholder-name').fill(cardName);
        // await this.expiryFrame.locator('#expiration').fill(expiry);
        // await this.cvvFrame.locator('#cvv').fill(cvv);
        // await this.amountFrame.locator('#label-amount').fill(amount);

    }
}