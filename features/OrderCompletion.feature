@OrderCompletion
Feature: TC-09 - Verify Successful Order Completion
  Verify that a user can successfully complete a purchase and reach the order confirmation page.

  @TC-30555 @OrderCompletionP2
  Scenario: Complete a purchase and verify order confirmation
    Given I am on the Sauce Labs demo application
    When I log in with username "standard_user" and password "secret_sauce"
    Then I am successfully logged in
    
    When I add a product to the cart
    And I navigate to the shopping cart
    Then the cart page displays the added items
    
    When I click the Checkout button
    Then the checkout page loads
    
    When I enter checkout information with first name "John", last name "Doe", postal code "12345"
    And I click the Continue button
    Then the checkout overview page is displayed
    
    Then the order summary can be reviewed
    When I click the Finish button
    Then the order confirmation page is displayed
    And the success message "THANK YOU FOR YOUR ORDER" is visible
    And the confirmation page URL contains "checkout-complete.html"
