Feature: Sending and verifying an Outlook email
    The task is to send an email from Outlook and verify that it appears in the Sent items folder
    So that I know the email sending functionality works

Scenario: Successfully sending a new email from Outlook with a random subject 
    Given I am logged into my Outlook account
    When I send an email to my Gmail address with a random subject
    Then an email with the matching subject should appear in the Sent folder
    And I delete all emails from the Sent items folder to clean up