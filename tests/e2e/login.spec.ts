import { test, expect } from "@playwright/test";
import { login } from "../helpers/auth";
import { users } from "../testData";

test.describe("Login", () => {
  test("successful login with standard_user", async ({ page }) => {
    await login(page, users.standard.username, users.standard.password);
  });

  test("failed login shows an error message", async ({ page }) => {
    await page.goto("");

    await page.getByPlaceholder("Username").fill(users.standard.username);
    await page.getByPlaceholder("Password").fill("wrong_password");
    await page.getByRole("button", { name: "Login" }).click();

    const error = page.locator('[data-test="error"]');
    await expect(error).toBeVisible();
    await expect(error).toContainText("Username and password do not match");
  });
});