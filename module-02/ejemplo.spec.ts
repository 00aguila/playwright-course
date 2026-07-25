import { test, expect } from "@playwright/test";

const USERNAME = process.env.TEST_USER_USERNAME ?? "standard_user";
const PASSWORD = process.env.TEST_USER_PASSWORD ?? "pizza123";

test.describe("Smoke with locators (M02)", () => {
    test("TC-01 - Catalog shows at less 1 pizza", async ({page}) => {
        //Arrange
        await page.goto("/");

        //Act
        const hOneHeader = await page.getByRole("heading", {level: 1}).textContent();
        console.log(hOneHeader);

        const welcomeheader = await page.getByRole("heading", { name: 'Welcome back!', level: 2}).textContent();
        console.log(welcomeheader);

        const usernamelabel = await page.getByText("Username").innerText();
        console.log(usernamelabel);

        const details = await page.getByText("Please enter your details.", { exact: true }).innerText();
        console.log(details);

        await page.getByPlaceholder("standard_user").fill(USERNAME);
        //await page.getByRole("textbox", { name: 'standard_user' }).fill(USERNAME);
        //await page.getByTestId("username-desktop").fill(USERNAME);

        await page.getByPlaceholder("••••••••").fill(PASSWORD);

        await page.getByRole("img", {name: 'SA flag'}).click();
        //await page.getByTestId("market-MX").click();

        //level 1
        //await page.getByRole("button", { name: "Sign In" }).click();
        await page.getByRole("button", { name: /sign in/i }).click();

        await page.getByAltText("بيبروني").click();
        
        //Assert
        const pizzaCards = page.locator("[data-testid^='pizza-card-']");
        await expect(pizzaCards.first()).toBeVisible({timeout: 30_000});
        
        const hawaian = await pizzaCards.nth(8).innerText();
        console.log(hawaian);
        
        const fungi = await pizzaCards.filter({hasText: "فونغي"}).textContent();
        console.log(fungi);
        
        const count = await pizzaCards.count();
        //console.log(count);
        expect(count).toBeGreaterThan(0); // >1
        expect(count).toBeGreaterThanOrEqual(1); // >= 1

        const fourCheese = await page.getByRole("heading", {level:3}).filter({hasText: "أجبان"}).innerText();
        console.log(fourCheese);
    });
});