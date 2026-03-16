const { Before, After, setDefaultTimeout } = require('@cucumber/cucumber');
const puppeteer = require('puppeteer');

setDefaultTimeout(60 * 1000);

Before(async function () {
    this.browser = await puppeteer.launch({
        headless: false, 
        defaultViewport: null,
        args: ['--start-maximized']
    });

    this.page = await this.browser.newPage();
    await this.page.goto('https://outlook.com', {
        waitUntil: 'domcontentloaded'
    });
});

After(async function () {
    if(this.browser){
        await this.browser.close();;
    }
});