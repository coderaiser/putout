import {createTest} from '@putout/test';
import * as declareFilename from './index.js';

const test = createTest(import.meta.url, {
    plugins: [
        ['declare-filename', declareFilename],
    ],
});

test('plugin-nodejs: convert-commonjs-to-esm: declare-filename: report: filename', (t) => {
    t.report('filename', [
        `Declare '__filename' in ESM`,
        `Declare '__filename' in ESM`,
    ]);
    t.end();
});

test('plugin-nodejs: convert-commonjs-to-esm: declare-filename: transform: filename', (t) => {
    t.transform('filename');
    t.end();
});

test('plugin-nodejs: convert-commonjs-to-esm: declare-filename: no report: declared', (t) => {
    t.noReport('declared');
    t.end();
});
