@AddToCart
Feature: AddToCart

  @TC-30548 @AddToCartP2
  Scenario: Verify Add Item to Cart Functionality
    Given I am on the login page
    When I enter valid credentials
    Then I should be on the inventory page
    When I note the current cart badge count
    When I click Add to cart for Sauce Labs Backpack
    Then the cart badge count should increase by 1
    Then the Add to cart button should change to Remove
