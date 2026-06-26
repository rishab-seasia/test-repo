@Login
Feature: Login
  Verify login functionality on the Sauce Labs demo application.

  @TC-30549 @LoginP2 @regression
  Scenario: Verify login with invalid credentials displays error message
    Given I am on the Sauce Labs demo application
    When I log in with username "invalid_user" and password "wrong_password"
    Then An error message should be displayed with text "Epic sadface: Username and password do not match"
    Then The user should remain on the login page
    Then The login form should still be visible
