# BUG-001: Cart badge does not decrement after removing item (hypothetical example)

## Environment
- OS: Windows 11
- Browser: Chromium (Playwright)
- App URL: https://www.saucedemo.com/

## Severity / Priority
- Severity: Medium (incorrect UI state may confuse users)
- Priority: Medium

## Preconditions
- Logged in as `standard_user`
- At least one item added to cart

## Steps to Reproduce
1. Add any item to cart
2. Open cart
3. Remove the item
4. Observe cart badge in the header

## Expected Result
Cart badge disappears or shows `0`.

## Actual Result
Cart badge remains visible and still shows `1`.

## Evidence
- Add screenshot/video here (Playwright artifact in CI, or local recording)

## Notes
This can affect user trust and might lead to duplicate orders if users believe items remain in cart.