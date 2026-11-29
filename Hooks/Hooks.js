import {
    Before,
    After,
    AfterAll,
    BeforeAll,
    BeforeStep,
    AfterStep
} from "@cucumber/cucumber";

import { BaseClass } from "../BaseClass/BaseClass.js";

let base;

export function getBase() {
    return base;
}

BeforeAll(async function () {
    console.log("=== Execution Start ===");
    console.log("Execution Start Time:", new Date().toISOString());
});

AfterAll(async function () {
    console.log("=== Execution End ===");
    console.log("Execution End Time:", new Date().toISOString());
});

Before({ timeout: 30000 }, async function () {
    console.log("=== Scenario Started ===");

    base = await BaseClass.browserLaunch("Chrome");

    await base.enterAppUrl("https://adactinhotelapp.com/");
});

After(async function () {
    console.log("=== Scenario Ended ===");

    if (base) {
        await base.closeBrowser();
        base = undefined;
    }
});

BeforeStep(async function () {
    console.log("=> Step In");
});

AfterStep(async function () {
    console.log("=> Step Out");
});