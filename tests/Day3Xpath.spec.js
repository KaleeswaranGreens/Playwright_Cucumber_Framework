import {test} from '@playwright/test'

test('xPath' , async({page})=>{
    await page.goto("https://www.omrbranch.com")

    const txtEmail = page.locator("//input[@id = 'email']")

    const txtPassword = page.locator("//input[@name= 'pass']")

    //const btnLogin = page.locator("//button[@value = 'login']")

    //Xpath with Position
    const btnLogin = page.locator("(//button[@type= 'submit'])[1]")

   await txtEmail.fill("Karan@gmail.com")

   await txtPassword.fill("Karan@1234")

   await btnLogin.click()

   await page.waitForTimeout(4000)
    
})