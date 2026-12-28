const { until } = require("selenium-webdriver");
const locator = require("../locators/login.locator");

class HalamanLogin {
    constructor(driver) {
        this.driver = driver;
    }

    async open() {
        await this.driver.get("https://www.saucedemo.com/");
    }

    async fillUsername(username) {
        await this.driver.findElement(locator.usernameInput).sendKeys(username);
    }

    async fillPassword(password) {
        await this.driver.findElement(locator.passwordInput).sendKeys(password);
    }

    async submit() {
        await this.driver.findElement(locator.loginButton).click();
    }

    async isCartDisplayed() {
        let cart = await this.driver.wait(
            until.elementLocated(locator.shoppingCart),
            10000
        );
        return await cart.isDisplayed();
    }

    async getErrorText() {
        let error = await this.driver.wait(
            until.elementLocated(locator.errorMessage),
            10000
        );
        return await error.getText();
    }
}

module.exports = HalamanLogin;