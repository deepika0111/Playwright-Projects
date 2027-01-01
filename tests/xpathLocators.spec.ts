import {test, expect, Locator} from "@playwright/test";

 test("Verify xpath locators - Absolute xpath", async({page})=>{
// Absolute xpath is used to retrieve a dom element from its root node.

await page.goto("https://testautomationpractice.blogspot.com/p/playwrightpractice.html");
const button:Locator = (page.locator("xpath=/html/body/div[3]/div[2]/div[2]/div[2]/div[1]/div[2]/div[2]/div[1]/div/div/ul/li[3]/a"));
await expect(button).toBeVisible();
await (button).click();

})


test("Verify xpath locators - Relative xpath", async({page})=>{
// Relative xpath is used to retrieve a dom element from its target node.

await page.goto("https://testautomationpractice.blogspot.com/p/playwrightpractice.html");
const button:Locator = (page.locator("xpath=//a[normalize-space()='Online Trainings']"));
await expect(button).toBeVisible();
await (button).click();

}) 

test("Verify xpath locators - Contains() xpath", async({page})=>{
// Contains() xpath is used to retrieve a dom element which contains a specific word.

await page.goto("https://demowebshop.tricentis.com/");
const products:Locator = page.locator("//h2/a[contains(@href,'computer')]");
const productsCount:number = await products.count();
expect (productsCount).toBeGreaterThan(0);
console.log("No.of products:", productsCount);
//console.log(await products.textContent());
//console.log("The name of the first product is : ", await products.first().textContent());
//console.log("The name of the second product is : ", await products.nth(1).textContent());
//console.log("The name of the third product is : ", await products.nth(2).textContent());
//console.log("The name of the last product is : ", await products.last().textContent());

const allProducts:string[] = await products.allTextContents();
console.log("All products", allProducts);
for(let pt of allProducts) {

    console.log(pt);
}

}) 

test("Verify xpath locators - starts-with() xpath", async({page})=>{
//starts-with xpath can be used by adding the first few words or the first word as the paramter

await page.goto("https://demowebshop.tricentis.com/");
const element:Locator = page.locator("//h2/a[starts-with(@href, '/25-virtual')]");
const elementCount:number = await element.count();
expect (elementCount).toBe(1);
console.log("No of item is : ", elementCount);

}) 


test("Verify xpath locators - text() xpath", async({page})=>{
// Similar to getByText() method of playwright locators
await page.goto("https://demowebshop.tricentis.com/");
const text:Locator =  (page.locator("//li/a[text()='Register']"));
await expect(text).toBeVisible();
await text.click();

})
