const puppeteer = require('puppeteer');
const LoginService = require('./services/LoginService');
const EmailComposerService = require('./services/EmailComposerService');
const SentItemsService = require('./services/SentItemsService');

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

async function setupAndExecute() {
    const { browser, page } = await setupBrowser();
    await tryRunAutomationAndClose(browser, page);
}

function initializeServices(page) {
    return {
        login: new LoginService(page),
        email: new EmailComposerService(page),
        sentItems: new SentItemsService(page)
    };
}

async function executeSteps(services) {
    await services.login.loginToOutlook();
    await services.email.sendEmail();
    await services.sentItems.findSentEmail();
    await services.sentItems.deleteAllSentEmails();
}

async function runAutomationTasks(page) {
    const services = initializeServices(page);
    await executeSteps(services);
}

//=================================================================
//                    HIBAKEZELŐ FÜGGVÉNYEK
//=================================================================

async function trySetupAndRun() {
    try {
        await setupAndExecute();
    } catch (error) {
        logBrowserError(error);
    }
}

async function tryRunAutomationAndClose(browser, page) {
    try {
        await runAutomationTasks(page);
    } catch (error) {
        logAutomationError(error);
    } finally {
        await browser.close();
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

//=================================================================
//                      FŐPROGRAM INDÍTÁSA
//=================================================================

(async () => {
    await trySetupAndRun();
})();
