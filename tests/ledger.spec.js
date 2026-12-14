
import {test,expect} from '@playwright/test';

test ('verify  ledger module',async ({page}) => {

    await page.goto('https://dkp8f948u7rd1.cloudfront.net/ledger');
    const page_title_ = await page.title();
    console.log(page_title_);

    const ledger_searchBox  = await page.getByPlaceholder(' Search by Ledger Id,Account Role...').fill('LED-0038');
    
    const allroles_dropdown = await page.locator('select').nth(0);
    



    
});