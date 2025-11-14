import { Browser, chromium, firefox, LaunchOptions, webkit } from "playwright-core";
import * as dotenv from 'dotenv';

export const getBrowser = (): Promise<Browser> => {
    dotenv.config();
    const browserType = process.env.BROWSER?.toLocaleLowerCase();
    switch(browserType){
        case "chrome":
            return chromium.launch(browserOptions);
        case "firefox":
            return firefox.launch(browserOptions);
        case "webkit":
            return firefox.launch(browserOptions);
        default:
            throw new Error(`Cant launch brower ${browserType}, plaese check browser type`);
    } 
}

const browserOptions: LaunchOptions = {
    headless: Boolean(process.env.HEADLESS)
}