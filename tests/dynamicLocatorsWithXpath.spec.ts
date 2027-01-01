import {test, expect, Locator} from "@playwright/test";

test("Verify dynamic locators using xpath", async({page})=>{
//Dynamic locators can be matched by using 'or' in the xpath locators.

await page.goto("https://testautomationpractice.blogspot.com/p/playwrightpractice.html");
for(let i=1; i<=1; i++); {
    let button:Locator = page.locator("//button[@name='start' or @name='stop']");
    await button.click();
    await page.waitForTimeout(2000);
}

})