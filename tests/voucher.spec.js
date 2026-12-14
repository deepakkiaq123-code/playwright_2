
import {test,expect} from '@playwright/test';

test ('verify voucher',async ({page}) => {

    await page.goto('https://dkp8f948u7rd1.cloudfront.net/voucher');
    const page_title = await page.title();
    console.log(page_title);

    const voucher_search_box = await page.getByPlaceholder(' Search by Voucher Id, payment Type...').fill('vch-000061'); 

    const month_dropdown = await page.locator('select').nth(0);
    const month_dd       = await month_dropdown.locator('option').all();   
    for (let i=0; i<month_dd.length; i++){                               // selects dropdown
        const text  = await month_dd[i].textContent();
        const value = await month_dd[i].getAttribute('value');
        
        await month_dropdown.selectOption(value);
        await expect(month_dropdown).toHaveValue(value);
        console.log('Month Selected : ',text.trim());
    } 

    const pages_dropdown = await page.locator('select').nth(1);
    const dd_pages       = await pages_dropdown.locator('option').all();  //selects all dropdown
    for (let i=0; i<dd_pages.length; i++){
        const text  = await dd_pages[i].textContent();
        const value = await dd_pages[i].getAttribute('value');

        await pages_dropdown.selectOption(value);
        await expect(pages_dropdown).toHaveValue(value);
        console.log('Page Selected :',text.trim());
    }

    // Pagination table ??

    
})



 