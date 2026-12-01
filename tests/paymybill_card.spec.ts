//import { test, expect } from '@playwright/test';
//import {test} from '../Fixtures/BaseFixture';
import {test} from '../Fixtures/PayMyBill_Card';
import paymentData from '../TestData/PaymentData.json';
import { PayMyBillCard } from '../Pages/PayMyBillCard';

//DDT Frame work
paymentData.forEach((data) => {
    test(`Payment using ${data.accountNumber}`,async ({ payMyBillPage }) => {
        await payMyBillPage.clickOnCreditCard();
        await payMyBillPage.enterAccountNumber(data.accountNumber);
             
            // data.cardNumber,
            // data.cardName,
            // data.expiry,
            // data.cvv,
            // data.amount
        
    });
});
