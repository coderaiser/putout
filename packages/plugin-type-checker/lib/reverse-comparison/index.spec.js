import {createTest} from '@putout/test';
import * as plugin from './index.js';

const test = createTest(import.meta.url, {
    plugins: [
        ['reverse-comparison', plugin],
    ],
});

test('printer: reverse-comparison: report', (t) => {
    t.report('reverse-comparison', `Reverse comparison`);
    t.end();
});

test('printer: reverse-comparison: transform', (t) => {
    t.transform('reverse-comparison');
    t.end();
});

test('printer: reverse-comparison: no report: equal', (t) => {
    t.noReport('equal');
    t.end();
});
