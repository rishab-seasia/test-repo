@AddToCart
Feature: TC-05 - Verify Add Item to Cart Functionality
  Verify that items can be added to the shopping cart with proper UI updates.

  @TC-30548 @AddToCartP2
  Scenario: Successfully add a product to cart
    Given I am on the Sauce Labs demo application
    When I log in with username "standard_user" and password "secret_sauce"
    Then I am successfully logged in
    
    When I retrieve and store the current cart count
    And I click add to cart button for the first product
    Then the cart badge count increases by 1
    And the add to cart button changes to remove
