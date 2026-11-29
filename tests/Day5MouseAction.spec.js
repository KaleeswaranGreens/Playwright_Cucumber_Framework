import {test} from '@playwright/test'

test('mouseHoverAction' , async({page})=>{
   await page.goto("https://www.omrbranch.com/apitestingtraininginchennaiomr")

   const courseElement = page.locator("//a[text() = 'Courses ']")

   //to perform the mouse hover action 
   await courseElement.hover()

   await page.waitForTimeout(3000)

   const oracleElement = page.locator("//a[text() = 'Oracle Training']")

   await oracleElement.hover()

   await page.waitForTimeout(2000)

   const sqlElement = page.locator("//a[text() = 'SQL Certification']")
   await sqlElement.click()
})

test('clickActions' , async({page})=>{
    await page.goto("https://www.omrbranch.com/softwaretestingtraininginchennaiomr")


    //--------------------Normal Click Action-------------------------------
    //const currentDateBtn = page.locator("//button[contains(text() , 'current date')]")

    //await currentDateBtn.click()

    //--------------------Double Click Action-------------------------------
    //const futureDate = page.locator("//button[contains(text() , 'future date')]")

    //to perform the double click action 
    //await futureDate.dblclick() 
    //await futureDate.click({clickCount : 2})

    //--------------------Right Click Action-------------------------------
    const rightclick = page.locator("//button[contains(text() , 'past date')]")
    await rightclick.click({button : 'right'})


    await page.waitForTimeout(3000)
})