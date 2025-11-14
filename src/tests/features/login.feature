Feature: User Authentication tests

  Background:
    Given User navigates to the practice application
    # And User click on form authentication

  Scenario Outline: Login should be success
    And User enter the username as "name2"
    And User enter the password as "Password1!#"
    When User click on the login button
    Then Login should be success
    Then Menu "<title>" is visible

    Examples:
    | title     |
    | Biography |
    | Fiction   |
  # Scenario: Login should not be success
  #   And User enter the username as "Invalid Username"
  #   And User enter the password as "Invalid Password"
  #   When User click on the login button
  #   Then Login should be fail