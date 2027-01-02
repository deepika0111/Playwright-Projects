import {test, expect} from "@playwright/test";

//fixtures - global variable like page and browser provided by playwright itself

test('Verify the title of the page', async ({page})=> {

await page.goto("https://testautomationpractice.blogspot.com/p/playwrightpractice.html");
let title : string = await page.title()
console.log("Title:", title);
await expect(page).toHaveTitle("Automation Testing Practice");

})