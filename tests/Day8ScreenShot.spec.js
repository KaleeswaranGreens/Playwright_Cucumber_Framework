import {test} from '@playwright/test'

test('screenshot', async ({page}) => {
   await page.goto("https://www.facebook.com")

   //to take screenshot of the current page 
   //await page.screenshot({path: 'facebookCurrentPage.png'})

   //to take screenshot of the current page with full page
   //await page.screenshot({path: 'facebookFullPage.png', fullPage: true})
   
})

test('screenshotOfLocator', async ({page}) => {
    await page.goto("https://www.omrbranch.com")

   await page.locator("#email").screenshot({path: 'emailLocator.png'})
})