import {createTest} from '@putout/test';
import * as plugin from './index.js';

const test = createTest(import.meta.url, {
    plugins: [
        ['apply-boolean-operator', plugin],
    ],
});

test('printer: apply-boolean-operator: report', (t) => {
    t.report('apply-boolean-operator', `Apply boolean operator: '-'`);
    t.end();
});

test('printer: apply-boolean-operator: transform', (t) => {
    t.transform('apply-boolean-operator');
    t.end();
});

test('type-checker: apply-boolean-operator: transform: length', (t) => {
    t.transform('length');
    t.end();
});

test('type-checker: apply-boolean-operator: no report: not-length', (t) => {
    t.noReport('not-length');
    t.end();
});
