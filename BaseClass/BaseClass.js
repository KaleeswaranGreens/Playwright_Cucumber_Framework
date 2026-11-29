import { chromium, firefox, webkit } from "@playwright/test";
import XLSX from "xlsx";

export class BaseClass {
  /**
   *
   * @param {import ("@playwright/test").Browser} browser
   * @param {import ("@playwright/test").BrowserContext} context
   * @param {import ("@playwright/test").Page} page
   */ c;
  constructor(browser, context, page) {
    this.browser = browser;
    this.context = context;
    this.page = page;
  }

  static async browserLaunch(browserType) {
    let browser;

    switch (browserType) {
      case "Chrome":
        browser = await chromium.launch({
    headless: process.env.CI === "true"
});
        break;

      case "FireFox":
        browser = await firefox.launch({ headless: false });
        break;

      case "WebKit":
        browser = await webkit.launch({ headless: false });
        break;

      default:
        throw new Error(`Unsupported browser: ${browserType}`);
    }

    const context = await browser.newContext();
    const page = await context.newPage();

    return new BaseClass(browser, context, page);
  }
  //close Browser
  async closeBrowser() {
    await this.browser.close();
  }

  //URL Launch
  async enterAppUrl(url) {
    await this.page.goto(url);
  }

  //find locator
  findLocator(loc) {
    return this.page.locator(loc);
  }

  //fill
  async elementFill(loc, data) {
    await this.findLocator(loc).fill(data);
  }

  //click
  async elementClick(loc) {
    await this.findLocator(loc).click();
  }

  //textcontent
  async elementGetText(loc) {
    return await this.findLocator(loc).textContent();
  }

  //title
  async getTitle() {
    return await this.page.title();
  }

  //hover
  async elementHover(loc) {
    await this.findLocator(loc).hover();
  }

  //double click
  async elementDoubleClick(loc) {
    await this.findLocator(loc).dblclick();
  }

  //right click
  async elementRightClick(loc) {
    await this.findLocator(loc).click({ button: 2 });
  }

  async screenshotFullPage(path) {
    await this.page.screenshot({ path: path, fullPage: true });
  }

  async wait(sec) {
    await this.page.waitForTimeout(sec);
  }

  async waitForSelector(loc) {
    await this.page.waitForSelector(loc);
  }

  //elementValue
  async elementValue(loc) {
    return await this.findLocator(loc).inputValue();
  }

  async elementInputValue(loc) {
    return await this.findLocator(loc).inputValue();
  }

  //dropDown
  async selectByIndex(loc, index) {
    await this.findLocator(loc).selectOption({ index: index });
  }

  async selectByValue(loc, value) {
    await this.findLocator(loc).selectOption({ value: value });
  }

  async selectByLabel(loc, text) {
    await this.findLocator(loc).selectOption({ label: text });
  }

  //excel read
  getCellDate(filePath, sheetName, index, property) {
    const workBook = XLSX.readFile(filePath);
    const sheet = workBook.Sheets[sheetName];
    const jsonData = XLSX.utils.sheet_to_json(sheet);
  }
}
