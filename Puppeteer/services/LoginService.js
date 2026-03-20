const SELECTORS = require('../constants/selectors');
const TEST_PARAMETERS = require('../constants/testParameters');
const InputHandler = require('./InputHandler');

class LoginService {

    constructor(page) {
        this.input = new InputHandler(page);
    }

    async loginToOutlook() {
        await this.submitEmailAddress();
        await this.submitPassword();
        await this.dismissStaySignedInPrompt();
    }

    async submitEmailAddress() {
        await this.input.waitAndClickNav(SELECTORS.login.startLoginBtn);
        await this.input.waitAndType(SELECTORS.login.emailInput, TEST_PARAMETERS.credentials.emailAdress);
        await this.input.waitAndClickNav(SELECTORS.login.emailNextBtn);
    }

    async submitPassword() {
        await this.input.waitAndClickNav(SELECTORS.login.usePasswordBtn);
        await this.input.waitAndType(SELECTORS.login.passwordInput, TEST_PARAMETERS.credentials.password);
        await this.input.waitAndClickNav(SELECTORS.login.passwordSubmitBtn);
    }

    async dismissStaySignedInPrompt() {
        await this.input.waitAndClickNav(SELECTORS.login.staySignedInCloseBtn);
    }
}

module.exports = LoginService;