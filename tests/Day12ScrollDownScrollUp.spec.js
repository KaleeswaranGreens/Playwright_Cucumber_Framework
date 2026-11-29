import { test } from "@playwright/test";

test("scrollDown", async ({ page }) => {
  await page.goto("https://traininginomr.co.in/selenium-courses-in-chennai/");

  const coreJavaElement = page.locator("//div[text()= ' Core Java '] ");

  //to perform the scrolldown action to particular element
  await coreJavaElement.scrollIntoViewIfNeeded();

  await page.waitForTimeout(4000);
});

test("basicScrollDownUp", async ({ page }) => {
  await page.goto("https://traininginomr.co.in/selenium-courses-in-chennai/");

  await page.waitForTimeout(2000);
  //scroll down action
  await page.evaluate(() => {
    window.scrollBy(0, 1500);
  });
  await page.waitForTimeout(2000);

  //scroll up action
  await page.evaluate(() => {
    window.scrollBy(0, -1500);
  });

  await page.waitForTimeout(2000);

  //Complete Scroll Down
  await page.evaluate(() => {
    window.scrollTo(0, document.body.scrollHeight);
  });

  await page.waitForTimeout(3000);

  //Complete Scroll Up
  await page.evaluate(() => {
    window.scrollTo(0, 0);
  });

  await page.waitForTimeout(3000);
});
