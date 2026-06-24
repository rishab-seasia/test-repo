@OrderCompletion
Feature: Order Completion

  @TC-30555 @OrderCompletionP2
  Scenario: Verify successful order completion
    Given I am on the login page
    When I enter valid credentials
    Then I am logged in
    When I add the first product to the cart
    Then the cart badge shows one item
    When I navigate to the cart page
    Then the cart page displays the added item
    When I click the checkout button
    Then the checkout information form is displayed
    When I enter checkout information with first name "John" last name "Doe" and postal code "12345"
    When I click the continue button
    Then the checkout overview page is displayed
    When I click the finish button
    Then the order confirmation page is displayed
    Then the success message "THANK YOU FOR YOUR ORDER" is displayed
    Then the page URL contains checkout-complete
