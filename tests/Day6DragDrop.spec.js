import { test } from "@playwright/test";

test("dragAndDrop", async ({ page }) => {
  await page.goto("https://www.omrbranch.com/seleniumtraininginchennaiomr");

  const dragSrc = page.locator("#credit2");

  //to find the locator for drop source
  const dropSrc = page.locator("#java-class");

  //to perform the drag and drop
  await dragSrc.dragTo(dropSrc);

  await page.waitForTimeout(2000);
});

test("keyboardAction", async ({ page }) => {
  await page.goto("https://www.facebook.com");

  await page.waitForTimeout(3000);

  await page.keyboard.type("GreensOMR");

  await page.waitForTimeout(3000);

  //to press and release the button
  await page.keyboard.press("Tab");

  await page.keyboard.type("Greens@123OMR");

  await page.waitForTimeout(2000);

  await page.keyboard.press("Tab");
  await page.keyboard.press("Tab");

  //to press the keyboard button
  await page.keyboard.down("Enter")

  //after press the button to release the button
  await page.keyboard.up("Enter")

  await page.waitForTimeout(4000)
});
