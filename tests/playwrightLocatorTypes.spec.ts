import {test, expect, Locator} from "@playwright/test";

test("Verify Playwright Locators - GetByAltText",async({page})=>{
//AltText will identify images (img/area tag)

await page.goto("https://testautomationpractice.blogspot.com/p/playwrightpractice.html");
const logo:Locator = page.getByAltText("logo image");
await expect(logo).toBeVisible();

})

test("Verify Playwright Locators - getByText", async({page})=>{
//getByText will identify text inside <p> </p> / <h> </h> / div like that

await page.goto("https://www.automationexercise.com/");
//const topic: Locator = page.getByText("Full-Fledged practice website for Automation Engineers");
await expect(page.getByText("Full-Fledged practice website for Automation Engineers")).toBeVisible;

}) 

test("Verify Playwright Locators - getByRole", async({page})=>{
//getByRole can be used to identify buttons, links, checkboxes, radio buttons and dropdowns
//Implicit defined roles - both tag name and role name will be same
//Explicit defined roles - tag name and role name will be different

await page.goto("https://testautomationpractice.blogspot.com/p/playwrightpractice.html");
await (page.getByRole('link',{name:'Home'})).click();
await expect(page.getByRole('heading',{name:'Navigation'})).toBeVisible();

})

test("Verify Playwright Locators - getByLabel", async({page})=>{
//getByLabel can be used while filling up forms where we retrieve the locator of the label's text.

await page.goto("https://the-internet.herokuapp.com/");
await (page.getByRole('link',{name:"Form Validation"})).click();
await (page.getByLabel('Username (lowercase letters and digits, 3 to 20)')).fill("deepika_98");
await (page.getByLabel('Email')).fill("deepi198nov@gmail.com");
await (page.getByLabel('Age (18 to 120)')).fill("28");
await (page.getByLabel('Website (optional)')).fill("www.facebook.com/deepika.prakash");

}) 

test("Verify Playwright Locators - getByPlaceholder", async({page})=>{
//getByPlaceholder is used by mentioning the placeholder text as a parameter

await page.goto("https://the-internet.herokuapp.com/");
await expect(page.getByPlaceholder("Type a name or a word from the description")).toBeVisible();
await (page.getByPlaceholder("Type a name or a word from the description")).fill("This field is filled for playwright locator testing purpose");

}) 

test("Verify Playwright Locators - getByTitle", async({page})=>{
//getByTitle is used when a title can be used as an attribute. It should have a meaningful title attribute.

await page.goto("https://testautomationpractice.blogspot.com/p/playwrightpractice.html");
await expect(page.getByTitle("Home page link")).toHaveText("Home");
await expect(page.getByTitle("HyperText Markup Language")).toHaveText("HTML");
await expect(page.getByTitle("Tooltip text")).toHaveText("This text has a tooltip");

}) 

test("Verify Playwright Locators - getByTestId", async({page})=>{
//getByTestId is used when the data test id is used as a parameter.

await page.goto("https://testautomationpractice.blogspot.com/p/playwrightpractice.html");
await expect(page.getByTestId('profile-email')).toHaveText("john.doe@example.com");
await expect(page.getByTestId("profile-name")).toHaveText("John Doe");

})