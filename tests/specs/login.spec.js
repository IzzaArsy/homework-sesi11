const { Builder } = require("selenium-webdriver");
const chrome = require("selenium-webdriver/chrome");
const assert = require("assert");
const HalamanLogin = require("../pages/login.page");
const { compareScreenshot } = require("../utils/visual");

describe("Sauce Demo - Login", function () {
    let driver;
    let login;

    before(async function () {
        let options = new chrome.Options();

        options.addArguments("--disable-features=PasswordLeakDetection");

        options.setUserPreferences({
            "credentials_enable_service": false,
            "profile.password_manager_enabled": false,
            "profile.password_manager_leak_detection": false
        });

        driver = await new Builder()
            .forBrowser("chrome")
            .setChromeOptions(options)
            .build();

        await driver.manage().window().setRect({ width: 1280, height: 800 });

        login = new HalamanLogin(driver);
    });

    beforeEach(async function () {
        await login.open();
    });

    afterEach(async function () {
        await driver.manage().deleteAllCookies();
        await driver.executeScript("window.localStorage.clear();");
    });

    after(async function () {
        await driver.quit();
    });

    // +
    it("Login success with valid account", async function () {
        await login.fillUsername("standard_user");
        await login.fillPassword("secret_sauce");
        await login.submit();

        assert.strictEqual(await login.isCartDisplayed(), true);

        assert.ok((await driver.getCurrentUrl()).includes("inventory"));

        let result = await compareScreenshot(driver, "login-success");
        assert.strictEqual(result.diffPixels, 0);
    });

    // -
    it("Login failed with invalid username", async function () {
        await login.fillUsername("salah");
        await login.fillPassword("secret_sauce");
        await login.submit();

       assert.strictEqual(
            await login.getErrorText(),
            "Epic sadface: Username and password do not match any user in this service"
        );

        assert.ok(!(await driver.getCurrentUrl()).includes("inventory"));

        let result = await compareScreenshot(driver, "login-invalid-username");
        assert.strictEqual(result.diffPixels, 0);
});
});