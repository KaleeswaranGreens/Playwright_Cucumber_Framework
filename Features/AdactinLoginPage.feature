@login
Feature: Validate the Adactin Login Page 

Scenario: Validation of Login Page with valid Credentials
Given user is on Adactin Login Page 
When user enters the valid username and valid password
And user click the login button
Then user verify the search hotel page is displayed or not 

Scenario: validation of Login Page with invalid Credentials
Given user is on Adactin Login Page
When user enters the invalid username and invalid password
And user click the login button 
Then user verify the error message is diplayed

Scenario Outline: Validation of Login Page with multiple invalid Credentials
Given user is on Adactin Login Page
When user enters username "<username>" and password "<password>"
And user click the login button 
Then user verify the error message is diplayed 

Examples:
    | username     | password |
    | Kaleeswaran  | 21234    | 
    | Suresh       | 1234     | 
    | GreensOMR    | greens   | 