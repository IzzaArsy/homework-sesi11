const fs = require("fs");
const path = require("path");
const { PNG } = require("pngjs");
const pixelmatch = require("pixelmatch");

const ROOT = path.join(__dirname, "..", "..", "visual");
const DIRS = {
    baseline: path.join(ROOT, "baseline"),
    actual: path.join(ROOT, "actual"),
    diff: path.join(ROOT, "diff"),
};

async function compareScreenshot(driver, name) {
    Object.values(DIRS).forEach((dir) => fs.mkdirSync(dir, { recursive: true }));

    let base64 = await driver.takeScreenshot();
    let actualBuffer = Buffer.from(base64, "base64");
    let baselinePath = path.join(DIRS.baseline, name + ".png");

    // Run pertama: simpan sebagai baseline
    if (!fs.existsSync(baselinePath)) {
        fs.writeFileSync(baselinePath, actualBuffer);
        return { baselineCreated: true, diffPixels: 0 };
    }

    let baseline = PNG.sync.read(fs.readFileSync(baselinePath));
    let actual = PNG.sync.read(actualBuffer);
    fs.writeFileSync(path.join(DIRS.actual, name + ".png"), actualBuffer);

    // Ukuran beda = pasti beda tampilan
    if (baseline.width !== actual.width || baseline.height !== actual.height) {
        return { baselineCreated: false, diffPixels: -1 };
    }

    let diff = new PNG({ width: baseline.width, height: baseline.height });
    let diffPixels = pixelmatch(
        baseline.data,
        actual.data,
        diff.data,
        baseline.width,
        baseline.height,
        { threshold: 0.1 }
    );

    if (diffPixels > 0) {
        fs.writeFileSync(path.join(DIRS.diff, name + ".png"), PNG.sync.write(diff));
    }

    return { baselineCreated: false, diffPixels };
}

module.exports = { compareScreenshot };