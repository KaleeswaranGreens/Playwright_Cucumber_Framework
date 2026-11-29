import { test } from "@playwright/test";

test("frames", async ({ page }) => {
  await page.goto("https://www.omrbranch.com/javatraininginchennaiomr");

  //to find the locator of the frame
  const txtFrame = page.frameLocator("#java-content");

  //to find the locator of the element have fun text inside the frame
  const haveFunText = txtFrame.locator(".why-learnROw");

  console.log(await haveFunText.textContent());
});

test("nestedFrames", async ({ page }) => {
  await page.goto("https://www.omrbranch.com/javatraininginchennaiomr");

  //to find the locator of the frame called automation frame
  const automationFrame = page.frameLocator("//iframe[@src='https://www.omrbranch.com/public/html/automation.html']");

  //to find the locator of the frame called core java frame inside the automation frame
  const coreJavaFrame = automationFrame.frameLocator("#core-java");

  //to find the locator of the frame called oops frame inside the core java frame
  const oopsFrame = coreJavaFrame.frameLocator("#oops");

  //to find the locator of the element Inheritance text inside the oops frame
  const txtOops = oopsFrame.locator("//li[text() = 'Inheritance']");
  console.log(await txtOops.textContent());
});

test("basicFrames", async ({ page }) => {
  await page.goto("https://www.omrbranch.com/javatraininginchennaiomr");

  //Accessing the frame using name
  const oopsFrame = page.frame({ name: "oops" });
  const txtOops = oopsFrame.locator("//li[text() = 'Inheritance']");
  console.log(await txtOops.textContent());
});

test('frameCount' , async({page})=>{
    await page.goto("https://www.omrbranch.com/javatraininginchennaiomr");

    const frameCount = page.frames()
    console.log("Frame Count : ",frameCount.length);

    for (const x of frameCount) {
        console.log(x.url())
    }
})