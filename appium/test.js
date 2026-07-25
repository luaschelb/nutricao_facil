const {remote} = require('webdriverio');

const capabilities = {
  platformName: 'Android',
  'appium:automationName': 'UiAutomator2',
  'appium:deviceName': 'Android',
  'appium:appPackage': 'com.luaschelb.NutricaoFacil',
  'appium:appActivity': '.MainActivity',
};

const wdOpts = {
  hostname: process.env.APPIUM_HOST || 'localhost',
  port: parseInt(process.env.APPIUM_PORT, 10) || 4723,
  logLevel: 'info',
  capabilities,
  waitforTimeout: 10000,  // 10 seconds global timeout
};

async function runTest() {
  const driver = await remote(wdOpts);
  try {
    const appsItem = await driver.$('//android.widget.TextView[@text="Meta de calorias: 2000"]');
    await appsItem.click();
  } finally {
    await driver.pause(1000);
    await driver.deleteSession();
  }
}

runTest().catch(console.error);