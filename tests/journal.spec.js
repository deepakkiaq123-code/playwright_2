
import {test,expect} from '@playwright/test';

test ('verify voucher',async ({page}) => {

    await page.goto('https://dkp8f948u7rd1.cloudfront.net/journal');
    const pageTitle = await page.title();
    console.log(pageTitle);

    const searchbox_journal = await page.getByPlaceholder('Search by journalId, type...').fill('JOUR_000035');

    const journalpagePeriod_dd      = await page.locator('select').nth(0);                // locator using 1st select tagname
    const journalpagePeriod_options = await journalpagePeriod_dd.locator('option').all(); // locator using option tagname
    for(let i=0;i<journalpagePeriod_options.length; i++){
        const text  = await journalpagePeriod_options[i].textContent();
        const value = await journalpagePeriod_options[i].getAttribute('value');

        await journalpagePeriod_dd.selectOption(value);
        await expect(journalpagePeriod_dd).toHaveValue(value);
        console.log('Month selected :',text.trim());
    }

    const showpageDropdown = await page.locator('select').nth(1);                       // locator using 2nd select tagname
    const showpageOptions  = await showpageDropdown.locator('option').all();           // locator using option tagname
    for(let i=0; i<showpageOptions.length; i++){
        const text  = await showpageOptions[i].textContent();
        const value = await showpageOptions[i].getAttribute('value');
        
        await showpageDropdown.selectOption(value);
        await expect(showpageDropdown).toHaveValue(value);
        console.log('Page selected :',text.trim());
    }

 
    // pagination table with nested for loop concept clicks all the links in loop





});