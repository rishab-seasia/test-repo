@Login
Feature: Login

  @regression @TC-30551 @LoginP2
  Scenario: Verify Login with Valid Credentials
    Given I am on the login page
    When I enter valid credentials
    Then I should be redirected to the inventory page
    Then I should see the products list
