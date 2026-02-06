import { test, expect } from "@playwright/test";
import { login } from "../helpers/auth";
import {
  addFirstItemToCart,
  openCart,
  completeCheckout,
  startCheckout,
  fillCheckoutInfo,
  continueCheckout,
  expectCheckoutError
} from "../helpers/shop";
import { users, checkoutCustomer } from "../testData";

test.describe("Checkout", () => {
  test("complete checkout flow", async ({ page }) => {
    await login(page, users.standard.username, users.standard.password);

    await addFirstItemToCart(page);
    await openCart(page);
    await completeCheckout(page, checkoutCustomer);
  });

  test("shows validation error when postal code is missing", async ({ page }) => {
    await login(page, users.standard.username, users.standard.password);

    await addFirstItemToCart(page);
    await openCart(page);
    await startCheckout(page);

    // Intentionally omit postal code (risk-based: common user error)
    await fillCheckoutInfo(page, { ...checkoutCustomer, zip: "" });
    await continueCheckout(page);

    await expectCheckoutError(page, "Postal Code is required");

    // Ensure we did not proceed to overview
    await expect(page.getByText("Checkout: Overview")).not.toBeVisible();
  });
});