const { Builder } = require("selenium-webdriver");
const chrome = require("selenium-webdriver/chrome");

before(async function () {
  this.timeout(60000);

  try {
    console.log("🚀 Iniciando Selenium...");

    let options = new chrome.Options();
    // comentar esto si quieres ver la ventana
    // options.headless();

    driver = await new Builder()
      .forBrowser("chrome")
      .setChromeOptions(options)
      .build();

    console.log("✔ Selenium iniciado correctamente");
  } catch (err) {
    console.error("❌ ERROR INICIALIZANDO CHROME DRIVER:");
    console.error(err);
    throw err;
  }
});

after(async () => {
  console.log("🛑 Cerrando Selenium...");
  if (driver) await driver.quit();
});
