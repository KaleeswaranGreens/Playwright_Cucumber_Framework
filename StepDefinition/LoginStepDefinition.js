import { Given, When, Then, After } from "@cucumber/cucumber"
import { BaseClass } from "../BaseClass/BaseClass.js"
import { LoginPage } from "../POM/LoginPage.js"
import { SearchHotelPage } from "../POM/SearchHotelPage.js"
import { getBase } from "../Hooks/Hooks.js"

let base

// ---------- Common steps (used for all scenarios) ----------
Given('user is on Adactin Login Page', { timeout: 60000 }, async function () {
   
})

When('user click the login button', async function () {
    const loginPage = new LoginPage(getBase().browser, getBase().context, getBase().page)
    await loginPage.clickLoginButton()
})


// ---------- Valid scenario ----------
When('user enters the valid username and valid password', async function () {
    const loginPage = new LoginPage(getBase().browser, getBase().context, getBase().page)
    await loginPage.login("KaleeswaranKaran", "J4RDP4")
})

Then('user verify the search hotel page is displayed or not', async function () {
    const searchHotelPage = new SearchHotelPage(getBase().browser, getBase().context, getBase().page)
    await searchHotelPage.searchHotel()
})

// ---------- Invalid scenario ----------
When('user enters the invalid username and invalid password', async function () {
    const loginPage = new LoginPage(getBase().browser, getBase().context, getBase().page)
    await loginPage.login("Kaleeswaran", "Karan@123")
})
Then('user verify the error message is diplayed', async function () {
    const loginPage = new LoginPage(
        getBase().browser,
        getBase().context,
        getBase().page
    );

    await loginPage.errorMessages();
});// ---------- Scenario Outline ----------
When('user enters username {string} and password {string}', async function (username, password) {
    const loginPage = new LoginPage(getBase().browser, getBase().context, getBase().page)
    await loginPage.login(username, password)
})