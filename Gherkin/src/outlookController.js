const SELECTORS = require('./selectors');
const DATA = require('./data');
const {waitAndClick, waitAndClickNav, waitAndType, waitAndTypeEnter } = require('./helpers');

async function loginToOutlook(page) {
    await waitAndClickNav(page, SELECTORS.login.startLoginBtn);
    await waitAndType(page, SELECTORS.login.emailInput, DATA.credentials.email);
    await waitAndClickNav(page, SELECTORS.login.emailNextBtn);

    await waitAndClickNav(page, SELECTORS.login.usePasswordBtn);
    await waitAndType(page, SELECTORS.login.passwordInput, DATA.credentials.password);
    await waitAndClickNav(page, SELECTORS.login.passwordSubmitBtn);

    await waitAndClickNav(page, SELECTORS.login.staySignedInCloseBtn);
}

async function sendEmail(page) {
    await waitAndClick(page, SELECTORS.inbox.newEmailBtn, 30000);

    await waitAndTypeEnter(page, SELECTORS.compose.recipientInput, DATA.credentials.email);
    await waitAndType(page, SELECTORS.compose.subjectInput, DATA.emailContent.subject);
    await waitAndClick(page, SELECTORS.compose.bodyInput);
    await waitAndType(page, SELECTORS.compose.bodyInput, DATA.emailContent.body);

    await waitAndClick(page, SELECTORS.compose.sendEmailBtn);
    await new Promise(resolve => setTimeout(resolve, 3000));
}

async function findSentEmail(page) {
    await waitAndClick(page, SELECTORS.inbox.sentEmailsBtn);
    await new Promise(resolve => setTimeout(resolve, 3000));
    await searchForEmail(page);
}

async function searchForEmail(page) {
    const exactSubjectSelector = `::-p-xpath(//span[contains(@class, 'TtcXM') and text()='${DATA.emailContent.subject}'])`;
    await page.waitForSelector(exactSubjectSelector, { visible: true, timeout: 15000 });
}

async function deleteAllSentEmails(page) {
     while (true) {
        const firstRow = await page.$(SELECTORS.inbox.rowSelector);
        if (!firstRow) {
            break;
        }
        const deleteBtn = await firstRow.$(SELECTORS.inbox.deleteBtnSelector);
        await deleteBtn.click();
        await new Promise(resolve => setTimeout(resolve, 3000));
    }
}

module.exports = {
    loginToOutlook,
    sendEmail,
    findSentEmail,
    searchForEmail,
    deleteAllSentEmails
}