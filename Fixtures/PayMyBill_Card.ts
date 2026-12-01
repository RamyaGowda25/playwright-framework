import { test as base, expect } from './BaseFixture';
import { PayMyBillCard } from '../Pages/PayMyBillCard';
type MyFixtures = {
    payMyBillPage: PayMyBillCard;
}
export const test = base.extend<MyFixtures>({
    payMyBillPage: async ({ basePage }, use) => {
        const payMyBillPage = new PayMyBillCard(basePage);
        await payMyBillPage.clickPayMyBill();
        await use(payMyBillPage);
    }

});
export { expect };