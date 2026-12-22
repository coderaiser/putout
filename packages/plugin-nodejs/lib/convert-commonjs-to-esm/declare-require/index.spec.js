import {createTest} from '@putout/test';
import * as declareRequire from './index.js';

const test = createTest(import.meta.url, {
    plugins: [
        ['declare-require', declareRequire],
    ],
});

test('plugin-nodejs: convert-commonjs-to-esm: declare-require: report: require', (t) => {
    t.report('require', [
        `Declare 'require' in ESM`,
        `Declare 'require' in ESM`,
    ]);
    t.end();
});

test('plugin-nodejs: convert-commonjs-to-esm: declare-require: transform: require', (t) => {
    t.transform('require');
    t.end();
});

test('plugin-nodejs: convert-commonjs-to-esm: declare-require: no report: declared', (t) => {
    t.noReport('declared');
    t.end();
});
