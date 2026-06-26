@AddItemToCart
Feature: Add Item to Cart

  @TC-30548 @AddItemToCartP2
  Scenario: User adds a product to the cart from the inventory page
    Given I am on the login page
    When I enter valid credentials
    Then I should be on the inventory page
    When I add "Sauce Labs Backpack" to the cart
    Then the cart badge count should be "1"
    Then the "Remove" button should be visible
