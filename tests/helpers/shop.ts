import { expect, type Page } from "@playwright/test";

/**
 * Adds the first product on the inventory page to the cart.
 */
export async function addFirstItemToCart(page: Page) {
  await page.getByRole("button", { name: /Add to cart/i }).first().click();

  const badge = page.locator(".shopping_cart_badge");
  await expect(badge).toHaveText("1");
}

/**
 * Opens cart page from header.
 */
export async function openCart(page: Page) {
  await page.locator(".shopping_cart_link").click();
  await expect(page).toHaveURL(/.*cart\.html/);
}

/**
 * Starts checkout from the cart page.
 * Keeps tests explicit: cart -> checkout info.
 */
export async function startCheckout(page: Page) {
  await page.getByRole("button", { name: "Checkout" }).click();
  await expect(page.getByText("Checkout: Your Information")).toBeVisible();
}

/**
 * Fills checkout info form.
 */
export async function fillCheckoutInfo(
  page: Page,
  customer: { first: string; last: string; zip: string }
) {
  await page.getByPlaceholder("First Name").fill(customer.first);
  await page.getByPlaceholder("Last Name").fill(customer.last);
  await page.getByPlaceholder("Zip/Postal Code").fill(customer.zip);
}

/**
 * Continues from checkout info form to overview.
 */
export async function continueCheckout(page: Page) {
  await page.getByRole("button", { name: "Continue" }).click();
}

/**
 * Asserts a checkout form error.
 */
export async function expectCheckoutError(page: Page, messagePart: string) {
  const error = page.locator('[data-test="error"]');
  await expect(error).toBeVisible();
  await expect(error).toContainText(messagePart);
}

/**
 * Completes checkout after at least one item is in cart.
 */
export async function completeCheckout(page: Page, customer: { first: string; last: string; zip: string }) {
  await startCheckout(page);
  await fillCheckoutInfo(page, customer);
  await continueCheckout(page);

  await expect(page.getByText("Checkout: Overview")).toBeVisible();
  await page.getByRole("button", { name: "Finish" }).click();

  await expect(page.getByText("Thank you for your order!")).toBeVisible();
}