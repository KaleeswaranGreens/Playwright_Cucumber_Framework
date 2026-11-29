import {test} from '@playwright/test'

test('BrowserLaunch' , async({page})=>{
    await page.goto("https://www.facebook.com")
})


