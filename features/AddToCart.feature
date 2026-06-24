@AddToCart
Feature: Add Item to Cart
  @TC-30548 @AddToCartP2
  Scenario: Verify add item to cart functionality
    Given I am on the Sauce Labs demo application
    When I log in with username standard_user and password secret_sauce
    Then I am successfully logged in
    When I note the current cart badge count
    And I select the Sauce Labs Backpack product
    And I click the add to cart button
    Then the cart badge count should increase by 1
    And the add to cart button should change to remove button
