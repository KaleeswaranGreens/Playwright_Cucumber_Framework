import { test } from "@playwright/test";

test("textContent", async ({ page }) => {
  await page.goto("https://www.omrbranch.com/javatraininginchennaiomr");

  const automationCourseText = page.locator(
    "//h1[text() = 'For Joining Automation Course']",
  );

  console.log(await automationCourseText.textContent());

  //Partial Text Xpath
  const text = page.locator("//p[contains(text(), 'We undertake')]");

  console.log(await text.textContent());
});

test("dynamicLocator", async ({ page }) => {
  await page.goto("https://www.omrbranch.com/apitestingtraininginchennaiomr");

  const textRegister = page.locator("//h2[contains(text(), 'Register - ')]");
  console.log(await textRegister.textContent());
});

test("dynamicLocators", async ({ page }) => {
  await page.goto("https://www.omrbranch.com");

  const rememberBtn = page.locator("//input[contains(@id, 'remember_')]");
  await rememberBtn.check();

  await page.waitForTimeout(2000);

  await rememberBtn.uncheck();

  await page.waitForTimeout(2000);
});
