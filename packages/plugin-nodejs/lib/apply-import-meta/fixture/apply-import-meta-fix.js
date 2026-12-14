import {dirname} from 'node:path';
import {fileURLToPath} from 'node:url';

const __filename = import.meta.filename;
const __dirname = import.meta.dirname;

readFile(__filename);
readDir(__dirname);
