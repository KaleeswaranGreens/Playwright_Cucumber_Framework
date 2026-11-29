import { expect } from "@playwright/test";
import { BaseClass } from "../BaseClass/BaseClass.js";

export class LoginPage extends BaseClass {
  constructor(browser, context, page) {
    super(browser, context, page);

    this.txtUserName = "#username";
    this.txtPassword = "#password";
    this.btnLogin = "#login";
    this.errorMessage = ".auth_error";
  }

  async login(userName, password) {
    await this.elementFill(this.txtUserName, userName);
    await this.elementFill(this.txtPassword, password);
  }

  async clickLoginButton() {
    await this.elementClick(this.btnLogin);
  }

  async errorMessages(){
     const  errorText = await this.elementGetText(this.errorMessage)
    expect(errorText).toContain("Invalid Login details")
    console.log("Error Message Verified")
  }
}