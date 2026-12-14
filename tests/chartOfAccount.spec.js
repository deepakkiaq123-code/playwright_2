
const {test,expect} = require ('@playwright/test');

test('Verify chart Of Account',async ({page}) => {

    await page.goto('https://dkp8f948u7rd1.cloudfront.net/chart_of_account');
    const pageTitle = await page.title();
    console.log(pageTitle);

 /*   await expect(page.getByText('chart_of_account',{exact:true})).toBeVisible(); //verify chart of account page is visible
    if(true){
        console.log('chart of account page is opened')
    }
    else {
        console.log('chart of account page is not opened')
    }
 */

    const searchBox     = await page.getByPlaceholder('Search by account code, type...').fill('ASSETS');

    const allPeriods_dd = await page.locator('select').nth(0);           // locator using 1st select tag name
    const dd_options    = await allPeriods_dd.locator('option').all(); // locator using option tag name
    for (let i=0; i<=dd_options.length; i++){
        const text  = await dd_options[i].textContent();
        const value = await dd_options[i].getAttribute('value');       // selects options in dropdown 1 by 1

        await allPeriods_dd.selectOption(value);
        await expect(allPeriods_dd).toHaveValue(value);
        console.log('Selected option : ',text.trim());
    }

    const showPage_dd = await page.locator('select').nth(1);          // locator using 2nd select tag name
    const pages_dd    = await showPage_dd.locator('option').all(); 
     for (let i=0; i<=pages_dd.length; i++) {
         const text  = await pages_dd[i].textContent();
         const value = await pages_dd[i].getAttribute('value');

         await showPage_dd.selectOption(value);
         await expect(showPage_dd).toHaveValue(value);
         console.log('Selected : ',text.trim());
     }   
    // pagination table :??



    


})