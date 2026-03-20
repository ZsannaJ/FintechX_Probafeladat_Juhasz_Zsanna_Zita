const { Given, When, Then } = require('@cucumber/cucumber');
const LoginService = require('../../src/services/LoginService');
const EmailComposerService = require('../../src/services/EmailComposerService');
const SentItemsService = require('../../src/services/SentItemsService');

Given('I am logged into my Outlook account', async function () {
    const loginService = new LoginService(this.page);
    await loginService.loginToOutlook();
});

When('I send an email to my Gmail address with a random subject', async function () {
    const emailService = new EmailComposerService(this.page);
    await emailService.sendEmail();
});

Then('an email with the matching subject should appear in the Sent folder', async function () {
    const sentItemsService = new SentItemsService(this.page);
    await sentItemsService.findSentEmail();
});

Then('I delete all emails from the Sent items folder to clean up', async function () {
    const sentItemsService = new SentItemsService(this.page);
    await sentItemsService.deleteAllSentEmails();
});