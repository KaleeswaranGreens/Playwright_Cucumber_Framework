import { test } from "@playwright/test";

test("idLocator", async ({ page }) => {
  await page.goto("https://www.omrbranch.com");

  //to find the locator for email input
  const txtUserEmail = page.locator("#email");

  //to find the locator for password input
  const txtPassword = page.locator("#pass");

  //to send the user email to the email input field
  await txtUserEmail.fill("Karan@gmail.com");

  //to send the password to password input field 
  await txtPassword.fill("Karan@1234")

  await page.waitForTimeout(3000) //3000ms = 3sec 
});

test('classLocator' , async({page})=>{
  await page.goto("https://www.omrbranch.com/apitestingtraininginchennaiomr")

  const txtAddress = page.locator(".form-control.address")
  await txtAddress.fill("32 OMR thoraipakkam")

  await page.waitForTimeout(4000)
})