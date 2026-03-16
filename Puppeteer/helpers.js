
//Rákattint egy elemre miután láthatóvá vált.
async function waitAndClick(page, selector, customTimeout = 10000) {
    await page.waitForSelector(selector, { visible: true, timeout: customTimeout });
    await page.click(selector);
} 

//Rákattint egy elemre, majd megvárja a teljes oldal újratöltődését. Oldalak közötti navigációhoz használatos.
async function waitAndClickNav(page, selector, customTimeout = 10000) {
    await page.waitForSelector(selector, { visible: true, timeout: customTimeout });
    await Promise.all([
        page.click(selector),
        page.waitForNavigation({ waitUntil: 'domcontentloaded' })
    ]);     
}

//Begépeli a szöveget egy beviteli mezőbe amint láthatóvá vált.
async function waitAndType(page, selector, text) {
    await page.waitForSelector(selector, { visible: true, timeout: 10000 });
    await page.type(selector, text, { delay: 50 });
}

//Begépeli a szöveget egy beviteli mezőbe, majd entert üt.
async function waitAndTypeEnter(page, selector, text) {
    await page.waitForSelector(selector, { visible: true, timeout: 10000 });
    await page.type(selector, text, { delay: 50 });
    await page.keyboard.press('Enter');
}

module.exports = { waitAndClick, waitAndClickNav, waitAndType, waitAndTypeEnter };