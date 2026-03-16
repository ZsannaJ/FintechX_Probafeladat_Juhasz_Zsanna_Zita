const { setWorldConstructor, World } = require('@cucumber/cucumber')

class CustomWorld extends World {

    constructor(options) {
    super(options)
    this.browser = null;
    this.page = null;
  }
}

setWorldConstructor(CustomWorld)
