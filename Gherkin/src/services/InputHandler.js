class InputHandler {

    constructor(page) {
        this.page = page;
    }

    //Rákattint egy elemre miután láthatóvá vált.
    async waitAndClick(selector, customTimeout = 10000) {
        await this.page.waitForSelector(selector, { visible: true, timeout: customTimeout });
        await this.page.click(selector);
    } 

    //Rákattint egy elemre, majd megvárja a teljes oldal újratöltődését. Oldalak közötti navigációhoz használatos.
    async waitAndClickNav(selector, customTimeout = 10000) {
        await this.page.waitForSelector(selector, { visible: true, timeout: customTimeout });
        await Promise.all([
            this.page.click(selector),
            this.page.waitForNavigation({ waitUntil: 'domcontentloaded' })
        ]);     
    }

    //Begépeli a szöveget egy beviteli mezőbe amint láthatóvá vált.
    async waitAndType(selector, text) {
        await this.page.waitForSelector(selector, { visible: true, timeout: 10000 });
        await this.page.type(selector, text, { delay: 50 });
    }

    //Begépeli a szöveget egy beviteli mezőbe, majd entert üt.
    async waitAndTypeEnter(selector, text) {
        await this.page.waitForSelector(selector, { visible: true, timeout: 10000 });
        await this.page.type(selector, text, { delay: 50 });
        await this.page.keyboard.press('Enter');
    }
}
module.exports = InputHandler;