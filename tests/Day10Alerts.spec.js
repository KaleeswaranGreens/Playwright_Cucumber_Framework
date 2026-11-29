import {test} from '@playwright/test'

test('basicAlert' , async({page})=>{
   await page.goto("https://www.omrbranch.com/softwaretestingtraininginchennaiomr")

   //to handle dialog
   page.on('dialog' , async(alert)=>{
        console.log(alert.message())

        //to click the OK Button in alert
       await alert.accept()
   })

   //to find the locator for the click the see the current date 
   const btnCurrentDate = page.locator("//button[contains(text() , 'current date')]")
   await  btnCurrentDate.click()

   await page.waitForTimeout(4000)
})

test('confirmAlert' , async({page})=>{
    await page.goto("https://www.omrbranch.com/softwaretestingtraininginchennaiomr")

   page.on('dialog' , async(alert)=>{
        console.log(alert.message())

        //to click the cancel button in alert 
        await alert.dismiss()
   })

   //to perform the double click action 
  await page.locator("//button[contains(text() , 'future date')]").dblclick()

  await page.waitForTimeout(4000)
})

test('promptAlert' , async({page})=>{
    await page.goto("https://www.omrbranch.com/softwaretestingtraininginchennaiomr")

    page.on('dialog' , async(alert)=>{
        console.log(alert.message())
       await alert.accept("04-Sept-2026")
    })

   await page.locator("//button[contains(text() , 'past date')]").click({button : 'right'})
   await page.waitForTimeout(4000)
})