import { test } from "@playwright/test"; 

test('User should access dashboard without login using stored session', async ({ page }) => {

await page.goto(`${process.env.BASE_URL}/app`);
})