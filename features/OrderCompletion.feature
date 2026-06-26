@OrderCompletion
Feature: Order Completion

  @TC-30555 @OrderCompletionP2
  Scenario: Verify successful order completion
    Given I am on the login page
    When I login with valid credentials
    Then I should be on the inventory page
    When I add the backpack to the cart
    Then the cart badge should show one item
    When I navigate to the cart page
    Then the cart page is displayed with added items
    When I click the checkout button
    Then the checkout information page is loaded
    When I enter checkout information
    When I click the continue button
    Then the checkout overview page is loaded
    When I review the order summary
    Then the order items and prices are displayed correctly
    When I click the finish button
    Then the order confirmation page is displayed
    Then the thank you message is displayed
    Then the page URL contains checkout complete
