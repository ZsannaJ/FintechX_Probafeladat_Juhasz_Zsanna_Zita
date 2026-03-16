const { Given, When, Then } = require('@cucumber/cucumber');
const DATA = require('../../src/data');
const {
    loginToOutlook,
    sendEmail,
    findSentEmail,
    deleteAllSentEmails
} = require('../../src/outlookController');

Given('I am logged into my Outlook account', async function () {
    await loginToOutlook(this.page);
});

When('I send an email to my Gmail address with a random subject', async function () {
    await sendEmail(this.page);
});

Then('an email with the matching subject should appear in the Sent folder', async function () {
    await findSentEmail(this.page);
});

Then('I delete all emails from the Sent items folder to clean up', async function () {
    await deleteAllSentEmails(this.page);
});