@AddCart
Feature: Add Item to Cart Functionality
  As a customer
  I want to add items to my shopping cart
  So that I can purchase them later

  @TC-30548 @AddCartP2
  Scenario: Successfully add a product to cart
    Given I am on the Sauce Labs demo application
    When I log in with username "standard_user" and password "secret_sauce"
    Then I am successfully logged in
    When I get the current cart badge count
    Then I select the product "Sauce Labs Backpack"
    When I click the add to cart button for the selected product
    Then the cart badge count increases by 1
    Then the add to cart button changes to remove button
