
import {test,expect} from '@playwright/test'; 
//const { cpSync } = require('node:fs');

test('verify organization',async ({page}) => {

    await page.goto('https://dkp8f948u7rd1.cloudfront.net/organization')

    await expect(page.getByText('organization',{exact:true})).toBeVisible(); // verify organization page is visible 
    if(true){
        console.log('organization page is opened')
    }
    else {
        console.log('organization page is not opened')
    }

    const editButton = await page.locator("//button[text()='Edit']"); // edit button xpath
    await editButton.click();                                        // clicks the edit button

    await expect(page.locator('           ', {exact:true})).toBeVisible(); //verify edit page is opened 

    const companyName  = await page.getByPlaceholder('GS Enterprise').fill('john'); // fill john instead of deva 
    const businessName = await page.getByPlaceholder('Demo Company').fill('Kiaq'); // fills kiaq
    const e_mail       = await page.getByPlaceholder('example@gmail.com').fill('abc@gmail.com'); 
    const taxNumber    = await page.getByPlaceholder('33ABCDE1234F1').fill('33ABCDE1234F1'); 
    const panNumber    = await page.getByPlaceholder('33ABCDE123').fill('33ABCDE123'); 
    const fin_year     = await page.getByPlaceholder('Apr 2026 - Mar 2027').fill('April 2026 - March 2027'); 
    

    const businessType_dropdown = await page.locator('[name="businessType"]');  // Locator of Business type dropdown 
    const dd = await businessType_dropdown.locator('option').all();
    for (let i=0; i<=dd.length;i++){
        let text  = await dd[i].textContent();                                  // selects all options in dropdown 
        let value = await dd[i].getAttribute('value');                          // one by one 
       // console.log("Selected :",text.trim());

        await businessType_dropdown.selectOption(value);
        await expect(businessType_dropdown).toHaveValue(value);               // selected value is equal to displayed value in businessType dropdown
        console.log("selected -",text.trim());
    }

    const businessStructure_dropdown = await page.locator('[name="businessStructure"]'); 
    const dd_2 = await businessStructure_dropdown.locator('option').all();
    for (let i=0; i<=dd_2.length; i++){
        let text  = await dd_2[i].textContent();
        let value = await dd_2[i].getAttribute('value');

        await businessStructure_dropdown.selectOption(value);
        await expect(businessStructure_dropdown).toHaveValue(value);
        console.log('selected :',text.trim());
    }

    const businessPlan_dropdown = await page.locator('[name="businessSubDropdown"]');
    const dd_3 = await businessPlan_dropdown.locator('option').all();
    for (let i=0;i<=dd_3.length; i++){
        let text  = await dd_3[i].textContent();
        let value = await dd_3[i].getAttribute('value');

        await businessPlan_dropdown.selectOption(value);
        await expect(businessPlan_dropdown).toHaveValue(value);
        console.log('Selected :',text.trim());
    }

    const registrationType_dropdown = await page.locator('[name="registrationType"]');
    const dd_4 = await registrationType_dropdown.locator('option').all();
    for (let i=0; i<=dd_4.length; i++){
        let text  = await dd_4[i].textContent();
        let value = await dd_4[i].getAttribute('value');

        await registrationType_dropdown.selectOption(value);
        await expect(registrationType_dropdown).toHaveValue(value);
        console.log('Selected :',text.trim());
    }

    const registered_address  = await page.getByPlaceholder('Enter registered address').fill('Adyar'); 
    const registered_district = await page.getByPlaceholder('Chennai').fill('chennai');
    const pinCode             = await page.getByPlaceholder('613410').fill('600091');
    const state               = await page.getByPlaceholder('Tamil Nadu').fill('Tamil Nadu');
    const country             = await page.getByPlaceholder('India').fill('India');

    const saveDetails_button  = await page.getByRole('button',{name: 'Save Details'}).click();  // clicks Save Details button

    const back = await page.locator('svg.mt-1.cursor-pointer').click(); // clicks back arrow, goes back to organization page

    await page.getByText('Branch List', {exact:true}).click();

    const text_box  = await page.getByPlaceholder('Search by branch name or city....').fill('chennai');
    
    const addButton = await page.getByRole('button',{name:'Add Branch'}).click();     // clicks Add Branch button
    await expect(page.getByText('Add New Branch',{exact:true})).toBeVisible();        //verify page is displayed 
    if(true){
        console.log('Add New Branch section is displayed')
    }
    else {
        console.log('Add New Branch section os not displayed')
    }

    const branchName        = await page.getByPlaceholder('GS Enterprise').fill('GS Enterprise');
    const businessType      = await page.getByPlaceholder('RETAIL').fill('Retail');

    const branchStatus    = await page.locator('[name="status"]');         // Selects all options one by one from branch status dropdown
    const branchStatus_dd = await branchStatus.locator('option').all();
    for (let i=0; i<=branchStatus_dd.length; i++){
        let text  = await branchStatus_dd[i].textContent();
        let value = await branchStatus_dd[i].getAttribute('value');

        await branchStatus.selectOption(value);     
        await expect(branchStatus).toHaveValue(value);
        console.log('Selected :',text.trim());
    }

    const address_textBox = await page.getByPlaceholder('No.22 , Krishna nagar , 2nd street').fill('no.5 , adyar , 4th street');
    const city            = await page.getByPlaceholder('Trichy').fill('chennai');
    const branch_state    = await page.getByPlaceholder('Tamilnadu').fill('Tamilnadu');

    await page.getByRole('button',{name: 'Save Details'}).click(); // clicks Save Details button 

    // pagination table ??
    
    await page.getByText('Overview', {exact:true}).click();




    














    
    for (let i=0; i<=dd.length; i++){
        let text = await dd[i].textContent();
        console.log(text.trim());
        if(text.trim() === 'SERVICES') {
            await businessType_dropdown.selectOption({label: 'SERVICES'});
            break;
        }
    }

    

    





});
