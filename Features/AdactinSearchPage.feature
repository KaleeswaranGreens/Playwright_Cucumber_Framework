@search
Feature: Validating adactin Search Hotel Page

    Scenario: Validation using DataTable WITHOUT header (raw)
        Given user is on Adactin Login Page
        When user enters the valid username and valid password
        And user click the login button
        Then user verify the search hotel page is displayed or not
        When user enters ... and click on search button without header

            | Sydney    | 1 - One   | 23/10/2026 | 24/10/2026 | 1 - One   |
            | Melbourne | 2 - Two   | 24/10/2026 | 25/10/2026 | 2 - Two   |
            | Sydney    | 3 - Three | 25/10/2026 | 26/10/2026 | 3 - Three |

    Scenario: Validation using DataTable WITH header (hashes)
        Given user is on Adactin Login Page
        When user enters the valid username and valid password
        And user click the login button
        Then user verify the search hotel page is displayed or not
        When user enters ... and click on search button with header
            | Location  | NoOfRoom  | checkInDate | checkOutDate | adultsPerRoom |
            | Sydney    | 1 - One   | 23/10/2026  | 24/10/2026   | 1 - One       |
            | Melbourne | 2 - Two   | 24/10/2026  | 25/10/2026   | 2 - Two       |
            | Sydney    | 3 - Three | 25/10/2026  | 26/10/2026   | 3 - Three     |