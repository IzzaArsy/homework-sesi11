const { By } = require("selenium-webdriver");

module.exports = {
    usernameInput: By.id("user-name"),
    passwordInput: By.id("password"),
    loginButton: By.id("login-button"),
    shoppingCart: By.css("[data-test='shopping-cart-link']"),
    errorMessage: By.css("[data-test='error']"),
};