# Manual Test Cases – Sauce Demo

## Scope
User login and basic purchase flow (cart + checkout).

## TC-001: Successful login
**Preconditions:** User has valid credentials.  
**Steps:**
1. Open the login page
2. Enter username `standard_user`
3. Enter password `secret_sauce`
4. Click Login  
**Expected:** User is redirected to inventory page and sees Products.

## TC-002: Failed login (invalid password)
**Steps:**
1. Open the login page
2. Enter username `standard_user`
3. Enter password `wrong_password`
4. Click Login  
**Expected:** Error message is shown, user remains on login page.

## TC-003: Add item to cart
**Preconditions:** Logged in  
**Steps:**
1. Click "Add to cart" on any product
2. Open cart  
**Expected:** Cart badge increments; item is listed in the cart.

## TC-004: Complete checkout
**Preconditions:** Logged in + at least 1 item in cart  
**Steps:**
1. Open cart
2. Click Checkout
3. Fill First Name, Last Name, Postal Code
4. Continue
5. Finish  
**Expected:** Confirmation message "Thank you for your order!" is shown.