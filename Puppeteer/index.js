const puppeteer = require('puppeteer');
const SELECTORS = require('./selectors');
const DATA = require('./data');
const {waitAndClick, waitAndClickNav, waitAndType, waitAndTypeEnter } = require('./helpers');

//=================================================================
//                     VÉGREHAJTÓ FÜGGVÉNYEK
//=================================================================

async function setupBrowser() {
    const browser = await puppeteer.launch({
        headless: false, 
        defaultViewport: null,
        args: ['--start-maximized']
    });

    const page = await browser.newPage();
    await page.goto('https://outlook.com', {
        waitUntil: 'domcontentloaded'
    });

    return {browser, page};
}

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
    // FIGYELEM: Ne használj itt waitAndClickNav-ot, mert lefagyasztja a futást!

    //30000ms várakozás kell itt, mert az Outlook felülete néha extrém lassan tölt be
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
    await tryFindingSentEmail(page);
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

async function runAutomationTasks(page) {
    await loginToOutlook(page);
    await sendEmail(page);
    await findSentEmail(page);
    await deleteAllSentEmails(page);
}

//=================================================================
//                    HIBAKEZELŐ FÜGGVÉNYEK
//=================================================================

async function trySetupAndRun() {
    try {
        const { browser, page } = await setupBrowser();
        await tryRunAutomationAndClose(browser, page);
    } catch (error) {
        logBrowserError(error);
        throw error;
    }
}

async function tryRunAutomationAndClose(browser, page) {
    try {
        await runAutomationTasks(page);
    } catch (error) {
        logAutomationError(error);
        throw error;
    } finally {
        await browser.close();
    }
}

async function tryFindingSentEmail(page) {
    try {
        await searchForEmail(page);
    } catch (error) {
        logSearchError(error);
        throw error;
    }
}

//=================================================================
//                      NAPLÓZÓ FÜGGVÉNYEK
//=================================================================

function logBrowserError(error) {
    console.error("Hiba történt a böngésző megnyitásánál!");
    console.error(error.message);
}

function logAutomationError(error) {
    console.error("Hiba történt a belépés vagy levélírás közben!");
    console.error(error.message);
}

function logSearchError(error) {
    console.error("Nem érkezett meg a levél!");
    console.error(error.message);
}

//=================================================================
//                      FŐPROGRAM INDÍTÁSA
//=================================================================

(async () => {
    await trySetupAndRun();
})();
