
import { prodConfig } from './prod.env';
import { stgConfig } from './staging.env';
import { devConfig } from './dev.env';
import { EnvData } from "./env.types";

const env = process.env.ENV || 'dev';


export function envConfig():EnvData {
    switch (env) {
        case 'staging':
            return stgConfig;
        case 'prod':
            return prodConfig;
        case 'dev':
        default:
            return devConfig;
    }
}
export const envTestData:EnvData=envConfig();
export default env;