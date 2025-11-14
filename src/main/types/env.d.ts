import { BrowserType } from "../browserFactory/browserType";

export {};

// declare global{
//     namespace NodeJS{
//         interface ProcessEnv{
//             BROWSER: "chrome" | "firefox" | "webkit"
//             ENVIRONMENT: "prod" | "sandbox"
//             HEADLESS: "true" | ""
//             URL: string
//         }
//     }
// }

declare namespace NodeJS{
        interface ProcessEnv{
            BROWSER: "chrome" | "firefox" | "webkit"
            ENVIRONMENT: "prod" | "sandbox"
            HEADLESS: "true" | ""
            URL: string
        }
}
