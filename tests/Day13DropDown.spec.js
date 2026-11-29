import { test } from "@playwright/test";

test("dropDown", async ({ page }) => {
  await page.goto("https://www.omrbranch.com/apitestingtraininginchennaiomr");

  //to find the locator for --> drop down country
  const dropDownCountry = page.locator("#country-list");

  //to select the option based on index in the drop down
  //await dropDownCountry.selectOption({ index: 1 });

  //to select the option based on value in the drop down
  //await dropDownCountry.selectOption({ value: "2" });

  //to select the option based on visible text in the drop down
  //await dropDownCountry.selectOption({ label: "Australia" });

  //or
  //await dropDownCountry.selectOption("India")
  await dropDownCountry.selectOption("102");

  await page.waitForTimeout(3000);
});

test("basicEvalute", async ({ page }) => {
  await page.goto("https://www.omrbranch.com/apitestingtraininginchennaiomr");

  const TitleConsole = await page.evaluate(() => {
    const title = document.title;
    console.log(title);
    return title;
  });
  console.log(TitleConsole);

  await page.waitForTimeout(8000);
});

test("dropDownSize", async ({ page }) => {
  await page.goto("https://www.omrbranch.com/apitestingtraininginchennaiomr");

  //to find the locator for --> drop down country
  const dropDownCountry = page.locator("#country-list");

  const totalCount = await dropDownCountry.evaluate(
    (select) => select.options.length,
  );
  console.log(totalCount);
});

test("allOptions", async ({ page }) => {
  await page.goto("https://www.omrbranch.com/apitestingtraininginchennaiomr");

  //to find the locator for --> drop down country
  const dropDownCountry = page.locator("#country-list");

  const allOptionDropDown = await dropDownCountry.evaluate((select) =>
    Array.from(select.options).map((e) => e.label),
  );
  for (const x of allOptionDropDown) {
    console.log(x);
  }
});

test("MultipleDropDown", async ({ page }) => {
  await page.goto("https://www.omrbranch.com/apitestingtraininginchennaiomr");

  const multipleDropDown = page.locator("#skills");
  //multiple option based on index
  //cawait multipleDropDown.selectOption([{index : 1} , {index:2} , {index:3}])

  //multiple option based on value
  await multipleDropDown.selectOption([
    { value: "Client Support" },
    { value: "Client Server" },
    { value: "Certifications" },
  ]);

  await page.waitForTimeout(5000);
});

test("isMultiple", async ({ page }) => {
  await page.goto("https://www.omrbranch.com/apitestingtraininginchennaiomr");

  const multipleDropDown = page.locator("#skills");
  const isMultiple = await multipleDropDown.evaluate(
    (select) => select.multiple,
  );
  console.log(isMultiple);
});

test("allOption", async ({ page }) => {
  await page.goto("https://www.omrbranch.com/apitestingtraininginchennaiomr");

  const multipleDropDown = page.locator("#skills");

  const allOptions = await multipleDropDown.evaluate((select) => {
    const options = Array.from(select.options);
    let arr = [];
    for (const x of options) {
      const text = x.label;
      arr.push(text);
    }
    return arr;
  });

  console.log("======All Options=====");
  for (const i of allOptions) {
    console.log(i);
  }
});

test("selectAllOptionByValue", async ({ page }) => {
  await page.goto("https://www.omrbranch.com/apitestingtraininginchennaiomr");

  const multipleDropDown = page.locator("#skills");

  const allOptionsText = await multipleDropDown.evaluate(select => {
    const textSelect = Array.from(select.options);
    let arr = [];
    textSelect.forEach((value, index) => {
      arr.push(value.label);
    });
    return arr;
  });
  await multipleDropDown.selectOption(allOptionsText);

  //to get the all selected options
  const selectedOption = await multipleDropDown.evaluate((select) =>
    Array.from(select.selectedOptions).map((e) => e.label),
  );

  selectedOption.forEach((value, index) => {
    console.log(value);
  });

  await page.waitForTimeout(3000);
  //deselect
  await multipleDropDown.selectOption([]);
  await page.waitForTimeout(3000);
});
