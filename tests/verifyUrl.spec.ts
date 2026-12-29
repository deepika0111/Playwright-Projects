import {test, expect} from "@playwright/test";

//fixtures - global variable like page and browser provided by playwright itself

test('Verify the URL of the page', async ({page})=> {

await page.goto("https://www.automationexercise.com/");
let url : string = await page.url()
console.log("URL:", url);
await expect(page).toHaveURL(/automationexercise/);

})