import { Before, After, BeforeAll, AfterAll, Status } from '@cucumber/cucumber';
import { Browser, BrowserContext } from 'playwright-core';
import { pageFixture } from './pageFixture';
import { getBrowser } from '../browserFactory/browserFactory';
import * as dotenv from 'dotenv';
import { getEnvironment } from '../types/environment';

let browser: Browser;
let browserContext: BrowserContext;

// 🟢 Запускається один раз перед усіма тестами
BeforeAll(async function () {
    console.log('BeforeAll: стартує браузер');
    getEnvironment();
    browser = await getBrowser();
});

// // 🔵 Виконується перед кожним сценарієм
Before(async function () {
    console.log('Before: створюємо нову вкладку');
    browserContext = await browser.newContext();
    pageFixture.page = await browserContext.newPage();
});

// // 🔴 Виконується після кожного сценарію
After(async function ({pickle, result}) {
    if(result?.status == Status.FAILED){
        const timestamp = Date.now();
        const imagePath = `./test-result/screenshots/${pickle.name}_${timestamp}.png`;
        // const image = await pageFixture.page.screenshot({path:"./test-result/screenshots/" + pickle.name + "_" + timestamp, type:"png"})
        // const image = await pageFixture.page.screenshot()
        const image = await pageFixture.page.screenshot({ path: imagePath, type: "png" })
        await this.attach(image, "image/png");
    }
    console.log('After: закриваємо вкладку');
    await pageFixture.page.close();
    await browserContext.close();
});

// // ⚫ Виконується один раз після всіх сценаріїв
AfterAll(async function () {
    console.log('AfterAll: закриваємо браузер');
    await browser.close();
});