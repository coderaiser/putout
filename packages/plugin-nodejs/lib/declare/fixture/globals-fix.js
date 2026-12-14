import a from 'a';
import {createRequire} from 'node:module';

const __dirname = import.meta.dirname;
const __filename = import.meta.filename;
const require = createRequire(import.meta.url);
const info = require('./package.json');

console.log(__filename, __dirname);
