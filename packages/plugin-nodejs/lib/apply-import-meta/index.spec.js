import {createTest} from '@putout/test';
import * as apply from './index.js';

const test = createTest(import.meta.url, {
    plugins: [
        ['nodejs/apply-import-meta', apply],
    ],
});

test('nodejs: apply-import-meta: report', (t) => {
    t.report('apply-import-meta', `Use 'import.meta' instead of 'fileURLToPath()'`);
    t.end();
});

test('nodejs: apply-import-meta: transform', (t) => {
    t.transform('apply-import-meta');
    t.end();
});

test('nodejs: apply-import-meta: no report: no-import-meta-url', (t) => {
    t.noReport('no-import-meta-url');
    t.end();
});

test('nodejs: apply-import-meta: no report: no-filename', (t) => {
    t.noReport('no-filename');
    t.end();
});
