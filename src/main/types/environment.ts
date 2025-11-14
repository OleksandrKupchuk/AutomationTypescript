import * as dotenv from 'dotenv';

export const getEnvironment = () => {
    dotenv.config({
        override: true,
        path: `src/main/environments/.env.${process.env.ENVIRONMENT}`
    })
}