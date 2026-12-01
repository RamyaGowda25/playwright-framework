import {test as base,expect,Page} from '@playwright/test';
type MyFixtures={
    basePage:Page;
};
export const test=base.extend<MyFixtures>
({
    basePage:async({page},use)=>
    {
        await page.goto('https://preprod.engie.com.au/',{
            waitUntil:'domcontentloaded',
            timeout:120000
        });

        await use(page);
    }

});
export {expect};



