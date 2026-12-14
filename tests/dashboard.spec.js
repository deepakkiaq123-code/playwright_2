
import {test,expect} from '@playwright/test';

test('verify dashboard', async ({ page }) => {


    await page.goto('https://dkp8f948u7rd1.cloudfront.net/dashboard');

    await expect (page.getByText('Dashboard',{exact:true})).toBeVisible(); // verify dashboard is visible 
    if(true){
        console.log('Dashboard page opened')
    }
    else{
        console.log('Dashboard page is not opened')
    }
//-------------------------------------------
    // const icons = page.locator('button:has(svg)');
    // const count = await icons.count();
    // console.log('Total icons = ', count);

    // for (let i=0; i<3; i++){
    //     const icon = icons.nth(i);
    // }
//---------------------------------------------

// Select date range ?? (date picker)

    await page.getByPlaceholder('Search').fill('Account');                 // Searchbar
    await page.getByPlaceholder('Search').press('Enter');                  // presses enter 
   
    await page.getByRole('button',{name: 'Start Insight'}).click();        // Click Start Insight button

    await expect(page).toHaveURL('/ai_and_ocr');                           
    await page.waitForTimeout(3000);                                       // wait for 3seconds
    await page.goBack();                                                   // Goes back to dashboard page

    const dropdown = ['yearly', 'monthly', 'weekly'];                      // for loop for selection all 3 elements in dropdown
    for(const item of dropdown){
        await page.getByRole('combobox').selectOption(item);
        await expect(page.getByRole('combobox')).toHaveValue(item); // Assertion - verify weather element is right
    }

    await page.getByRole('button',{name: 'View All'}).click();          // clicks View All button
    await page.waitForTimeout(3000);                                    // wait for 3seconds
    await page.goBack();                                                // Goes back to dashboard page

    const dropdown_2 = ['5','10','20','50'];                           // for loop for selection all elements in dropdown
    for(const item_ of dropdown_2){
        await page.getByRole('combobox').selectOption(item_);
        await expect(page.getByRole('combobox')).toHaveValue(item_);
    }

    //Pagination table  (inside view download pdf , export pdf buttons)

    const nextButton = page.getByRole('button',{name:'Next'});

    

    















    await page.getByRole('button',{name: 'Create User'}).click();       // clicks Create User button
    await expect(page.getByText('users',{exact:true})).toBeVisible();   // verify users page is visible 
    if(true){
        console.log('Create User Button clicked successfully')
    }
    else{
        console.log('Create User Button is not clicked')
    }

    await page.getByRole('button',{name: 'Create Invoice'}).click();         // clicks Create Invoice button
    await expect(page.getByText('createInvoice',{exact:true})).toBeVisible();  // verify createInvoice page is visible 
    if(true){
        console.log('createInvoice page opened successfully')
    }
    else {
        console.log('createInvoice page is not opened')
    }

    await page.getByRole('button',{name: 'Upload (OCR)'}).click();            // clicks upload (OCR) button
    await expect(page.getByText('ai_and_ocr',{exact:true})).toBeVisible();    // verify ai_and_ocr page opened
    if(true){
        console.log('Page opened')
    }
    else {
        console.log('Not opened')
    }

    await page.getByRole('button',{name: 'Record Payment'}).click();           //clicks Record Payment button
    await expect(page.getByText('recordpayment',{exact:true})).toBeVisible();  //verify recordpayment page opened 
    if(true){
        console.log('Page opened')
    }
    else {
        console.log('Not opened')
    } 

    await page.evaluate(() =>
    window.scrollBy(0,500));
    
    await page.waitForTimeout(3000); 

     await page.evaluate(() =>
    window.scrollBy(0,-500));
    
   
});