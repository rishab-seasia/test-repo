@AddToCart
Feature: Add Item to Cart
  @TC-05 @AddToCartP2
  Scenario: Successfully add item to cart
    Given I am on the Sauce Labs demo application
    When I log in with username "standard_user" and password "secret_sauce"
    When I note the current cart item count
    When I select the "Sauce Labs Backpack" product from inventory
    When I add the product to cart
    Then the cart badge count increases by one
    Then the Add to Cart button changes to Remove
