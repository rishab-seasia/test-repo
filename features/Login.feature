@Login
Feature: Login

  @TC-30549 @LoginP2 @regression
  Scenario: Verify login fails with invalid credentials
    Given I am on the Sauce Labs demo application
    When I log in with username "invalid_user" and password "wrong_password"
    Then I should see an error message "Epic sadface: Username and password do not match"
    Then I am still on the login page
