import { test } from "@playwright/test";
import { BaseClass } from "../BaseClass/BaseClass.js";
import { LoginPage } from "../POM/LoginPage.js";
import { SearchHotelPage } from "../POM/SearchHotelPage.js";

test("loginTest", async ({}) => {
  const base = await BaseClass.browserLaunch("Chrome");
  await base.enterAppUrl("https://adactinhotelapp.com/");

  const login = new LoginPage(base.browser, base.context, base.page);
  await login.login("KaleeswaranKaran", "7OI1V5");
  await login.clickLoginButton();

  const search = new SearchHotelPage(base.browser , base.context , base.page)
  await search.searchHotel()
  await search.searchHotelField("Sydney" , "3 - Three" , "01/10/2026" , "02/10/2026" , "2 - Two")

  await base.wait(4000)
});
