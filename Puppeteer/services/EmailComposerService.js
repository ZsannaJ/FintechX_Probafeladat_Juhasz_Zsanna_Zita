const SELECTORS = require('../constants/selectors');
const TEST_PARAMETERS = require('../constants/testParameters');
const InputHandler = require('./InputHandler');

class EmailComposerService {

    constructor(page) {
        this.input = new InputHandler(page);
    }

    async sendEmail() {
        await this.openNewEmailDraft();
        await this.fillEmailContent();
        await this.dispatchEmail();
    }

    async openNewEmailDraft() {
        // FIGYELEM: Ne használj itt waitAndClickNav-ot, mert lefagyasztja a futást!
        // 30000ms várakozás kell itt, mert az Outlook felülete néha extrém lassan tölt be
        await this.input.waitAndClick(SELECTORS.inbox.newEmailBtn, 30000);
    }

    async setRecipient() {
        await this.input.waitAndTypeEnter(SELECTORS.compose.recipientInput, TEST_PARAMETERS.credentials.emailAdress);
    }

    async setSubject() {
        await this.input.waitAndType(SELECTORS.compose.subjectInput, TEST_PARAMETERS.emailContent.messageSubject);
    }

    async setMessageBody() {
        await this.input.waitAndClick(SELECTORS.compose.bodyInput);
        await this.input.waitAndType(SELECTORS.compose.bodyInput, TEST_PARAMETERS.emailContent.messageBbody);
    }

    async fillEmailContent() {
        await this.setRecipient();
        await this.setSubject();
        await this.setMessageBody(); 
    }

    async dispatchEmail() {
        await this.input.waitAndClick(SELECTORS.compose.sendEmailBtn);
        await new Promise(resolve => setTimeout(resolve, 3000));
    }

}

module.exports = EmailComposerService;