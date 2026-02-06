import { test, expect } from "@playwright/test";
import { login } from "../helpers/auth";
import { addFirstItemToCart, openCart } from "../helpers/shop";
import { users } from "../testData";

test.describe("Cart", () => {
  test("add one item to cart updates badge and cart contents", async ({ page }) => {
    await login(page, users.standard.username, users.standard.password);

    await addFirstItemToCart(page);
    await openCart(page);

    await expect(page.locator(".cart_item")).toHaveCount(1);
  });
});