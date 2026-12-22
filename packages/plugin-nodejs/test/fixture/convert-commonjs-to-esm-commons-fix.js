import {readFile, readDir} from 'fs/promises';

const __dirname = import.meta.dirname;
const __filename = import.meta.filename;

readFile(__filename);
readDir(__dirname);
