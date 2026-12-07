import { test, expect } from '@playwright/test';

test('login test', async ({ page }) => {
  await page.goto('https://dkp8f948u7rd1.cloudfront.net/')


 await page.locator('[name="email"]').fill('testing@erp.com')   // userName
 await page.locator('[name="password"]').fill('Qwerty@123')     // password

 
 page.once('dialog', async dialog => {                          //Alert handling before clicking login 
  console.log(dialog.message())
  await dialog.accept()
 })
 await page.getByRole('button',{name: 'Login'}).click()         // click loginButton

  // verify dashboard url 
  await expect(page).toHaveURL(/dashboard/);
  //Verify page title
  await expect(page.getByRole('heading',{name: 'Dashboard'})).toBeVisible();

});


















/* command is returning a promise ,
Its mandatory to have await. 
If we have await, its mandatory to have async

whenever we use playwright its an async functoion Bcaz 
we have to wait until website is opened.
*/