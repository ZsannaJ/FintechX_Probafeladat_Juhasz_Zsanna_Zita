const SELECTORS = {
    login: {
        startLoginBtn: '#c-shellmenu_custom_outline_signin_bhvr100_right',
        emailInput: '#i0116',
        emailNextBtn: '#idSIButton9',
        usePasswordBtn: 'text/A jelszó használata',
        passwordInput: '#passwordEntry',
        passwordSubmitBtn: '#view > div > div.___1hpzav7.f22iagw.f1vx9l62.f1noh358.fyym0d2 > button',
        staySignedInCloseBtn: '#close-button'
    },
    inbox: {
        newEmailBtn: 'text/Új üzenet',
        sentEmailsBtn: 'text/Elküldött elemek',
        rowSelector: '.jGG6V.gDC9O.UWKUc',
        deleteBtnSelector: 'div[title="Törlés"]'
    },
    compose: {
        recipientInput: 'div[aria-label="Címzett"], input[aria-label="To"]',
        subjectInput: '[id^="MSG_"][id$="_SUBJECT"]',
        bodyInput: '#editorParent_1 > div > div',
        sendEmailBtn: '[id^="splitButton-"][id$="__primaryActionButton"]'
    }
};
module.exports = SELECTORS;
