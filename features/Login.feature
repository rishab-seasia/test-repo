@Login
Feature: Login
  Verify login functionality with valid and invalid credentials.

  @TC-30549 @LoginP2 @regression
  Scenario: Verify login with invalid credentials
    Given I am on the Sauce Labs demo application
    When I enter invalid username "invalid_user" in the Username field
    When I enter invalid password "wrong_password" in the Password field
    When I click the Login button
    Then error message "Epic sadface: Username and password do not match" is displayed
    Then I remain on the login page
    And I remain on the login page
