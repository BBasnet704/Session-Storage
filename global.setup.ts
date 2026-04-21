import { chromium } from "@playwright/test";
import dotenv from "dotenv";

dotenv.config();

async function globalSetup() {
  const browser = await chromium.launch();
  const context = await browser.newContext();
  const page = await context.newPage();

  await page.goto(`${process.env.BASE_URL!}/auth/login`);
  
    await page.locator('#email').fill(process.env.BASE_USERNAME!);
    await page.locator('#password').fill(process.env.BASE_PASSWORD!);
    await page.getByRole('button', { name: 'Sign In' }).click();

  await context.storageState({ path: "storageState.json" });
  await browser.close();
}
export default globalSetup;