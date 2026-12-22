import {createTest} from '@putout/test';
import * as declareDirname from './index.js';

const test = createTest(import.meta.url, {
    plugins: [
        ['declare-dirname', declareDirname],
    ],
});

test('plugin-nodejs: convert-commonjs-to-esm: declare-dirname: report: dirname', (t) => {
    t.report('dirname', [
        `Declare '__dirname' in ESM`,
        `Declare '__dirname' in ESM`,
    ]);
    t.end();
});

test('plugin-nodejs: convert-commonjs-to-esm: declare-dirname: transform: dirname', (t) => {
    t.transform('dirname');
    t.end();
});

test('plugin-nodejs: convert-commonjs-to-esm: declare-dirname: no report: declared', (t) => {
    t.noReport('declared');
    t.end();
});
