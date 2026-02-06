import { expect, type Page } from "@playwright/test";

/**
 * Logs in using Sauce Demo credentials.
 * Centralized helper reduces duplication and keeps tests focused on intent.
 */
export async function login(page: Page, username = "standard_user", password = "secret_sauce") {
  await page.goto(""); // baseURL root
  await page.getByPlaceholder("Username").fill(username);
  await page.getByPlaceholder("Password").fill(password);
  await page.getByRole("button", { name: "Login" }).click();

  // Why: URL check + visible header makes login assertion more robust
  await expect(page).toHaveURL(/.*inventory\.html/);
  await expect(page.getByText("Products")).toBeVisible();
}