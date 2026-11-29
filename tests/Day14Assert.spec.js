import { expect, test } from "@playwright/test";

test("navigation", async ({ page }) => {
  await page.goto("https://www.google.com");

  await page.waitForTimeout(3000);

  await page.goto("https://www.omrbranch.com");

  await page.waitForTimeout(3000);

  await page.goBack();

  await page.waitForTimeout(2000);

  await page.goForward();

  await page.waitForTimeout(2000);

  await page.reload()
});

test('asserturlTitle' , async({page})=>{
    await page.goto("https://www.omrbranch.com")

    //to get the title 
    const pageTitle = await page.title()
    console.log("Page Title : ",pageTitle)

    //assert for title 
   await expect(page).toHaveTitle("Thoraipakkam OMR Branch")

   //to get the url of the page 
   const pageUrl = page.url()

   console.log(pageUrl)

   //assert for the url 
   await expect(page).toHaveURL("")
})

test('assertvisibleandeditable',async({page})=>{
    await page.goto("https://www.omrbranch.com")

   const txtUserName =  page.locator("#email")

   //assert for visible
   await expect(txtUserName).toBeVisible()

   //assert for editable
   await expect(txtUserName).toBeEditable()

   //assert for Enable 
   await expect(txtUserName).toBeEnabled()

   await txtUserName.fill("Greens@gmail.com")

   await page.waitForTimeout(2000)
})