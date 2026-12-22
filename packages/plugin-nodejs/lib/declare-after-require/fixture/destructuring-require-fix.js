const require = createRequire(import.meta.url);
const __dirname = import.meta.dirname;
const DIR = __dirname + '/';

const {createConfig} = require(DIR + 'config');

export const configPath = require(DIR + 'config');

export const createConfigManager = createConfig;
