const SELECTORS = require('../constants/selectors');
const TEST_PARAMETERS = require('../constants/testParameters');
const InputHandler = require('./InputHandler');

class SentItemsService{

    constructor(page) {
        this.page = page;
        this.input = new InputHandler(page);
    }

    async findSentEmail() {
        await this.input.waitAndClick(SELECTORS.inbox.sentEmailsBtn);
        await new Promise(resolve => setTimeout(resolve, 3000));
        await this.tryFindingSentEmail();
    }

    async searchForEmail() {
        const exactSubjectSelector = `::-p-xpath(//span[contains(@class, 'TtcXM') and text()='${TEST_PARAMETERS.emailContent.messageSubject}'])`;
        await this.page.waitForSelector(exactSubjectSelector, { visible: true, timeout: 15000 });
    }

    async deleteAllSentEmails() {
        while (await this.hasEmailsToDelete()) {
            await this.deleteFirstEmail();
        }
    }

    async hasEmailsToDelete() {
        const firstRow = await this.page.$(SELECTORS.inbox.rowSelector);
        return firstRow !== null;
    }

    async deleteFirstEmail() {
        const firstRow = await this.page.$(SELECTORS.inbox.rowSelector);
        const deleteBtn = await firstRow.$(SELECTORS.inbox.deleteBtnSelector);
        await deleteBtn.click();
        await new Promise(resolve => setTimeout(resolve, 3000));
    }

    async tryFindingSentEmail() {
        try {
            await this.searchForEmail();
        } catch (error) {
            this.logSearchError(error);
        }
    }

    logSearchError(error) {
        console.error("Nem érkezett meg a levél!");
        console.error(error.message);
    }

}

module.exports = SentItemsService;