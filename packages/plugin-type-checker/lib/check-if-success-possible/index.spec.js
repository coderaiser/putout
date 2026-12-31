import {createTest} from '@putout/test';
import * as plugin from './index.js';

const test = createTest(import.meta.url, {
    plugins: [
        ['check-if-success-possible', plugin],
    ],
});

test('printer: check-if-success-possible: report', (t) => {
    t.report('check-if-success-possible', `Success path ('+') is absent in Type Checker, all branches routes to fail ('-')`);
    t.end();
});

test('printer: check-if-success-possible: no transform', (t) => {
    t.noTransform('check-if-success-possible');
    t.end();
});

test('printer: check-if-success-possible: no report: wrong-name', (t) => {
    t.noReport('wrong-name');
    t.end();
});

test('type-checker: check-if-success-possible: no report: check-if-success-possible-not-string', (t) => {
    t.noReport('check-if-success-possible-not-string');
    t.end();
});
