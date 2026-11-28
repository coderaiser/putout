import {createTest} from '@putout/test';
import * as plugin from './index.js';

const test = createTest(import.meta.url, {
    plugins: [
        ['add-missing-colon', plugin],
    ],
});

test('printer: add-missing-colon: report', (t) => {
    t.report('add-missing-colon', `Add missing colon: '+ -> !' -> '+: -> !'`);
    t.end();
});

test('printer: add-missing-colon: transform', (t) => {
    t.transform('add-missing-colon');
    t.end();
});

test('printer: add-missing-colon: no report: single', (t) => {
    t.noReport('single');
    t.end();
});
