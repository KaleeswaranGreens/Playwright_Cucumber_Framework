import {chromium, test} from '@playwright/test'

test('WHandle' , async({ })=>{
   const browser = await chromium.launch()
   const context = await browser.newContext()
   const page = await context.newPage()

   await page.goto("https://www.flipkart.com")

   const serachInput = page.locator("(//input[@name = 'q'])[1]")

   //to enter the text inside the search box 
  await serachInput.fill("Iphone")

   await page.keyboard.press("Enter")

   const btnIphone = page.locator("//div[text() = 'Apple iPhone 15 (Black, 128 GB)']")
   await btnIphone.click()

   await page.waitForLoadState('networkidle') //to wait for page scheudle 

   //to get all the opened page 
   const allPages = context.pages()

   const parentWindow = allPages[0]
   const childWindow = allPages[1]

   //to find the locator for buy now button in child window
   const buyBtn = childWindow.locator("//div[text() = 'Buy now']")
   await buyBtn.click()

   const childText = childWindow.locator("//h1[text() = 'Apple iPhone 15 (Black, 128 GB)']")
   console.log("Child Window Text : ", await childText.textContent())

   const parentText = parentWindow.locator("//div[text() = 'Apple iPhone 15 (Black, 128 GB)']")
   console.log("Parent Window Text : ",await parentText.textContent())

   await page.waitForTimeout(6000)
})