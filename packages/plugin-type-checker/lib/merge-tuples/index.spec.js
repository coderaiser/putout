import {createTest} from '@putout/test';
import * as plugin from './index.js';

const test = createTest(import.meta.url, {
    plugins: [
        ['merge-tuples', plugin],
    ],
});

test('printer: merge-tuples: report', (t) => {
    t.report('merge-tuples', `Merge tuple of type checker`);
    t.end();
});

test('printer: merge-tuples: transform', (t) => {
    t.transform('merge-tuples');
    t.end();
});

test('printer: merge-tuples: transform: not-starts-with-is', (t) => {
    t.transform('not-starts-with-is');
    t.end();
});

test('printer: merge-tuples: transform: not-boolean', (t) => {
    t.transform('not-boolean');
    t.end();
});

test('printer: merge-tuples: transform: boolean-no-arrow', (t) => {
    t.transform('boolean-no-arrow');
    t.end();
});

test('printer: merge-tuples: transform: boolean-arrow', (t) => {
    t.transform('boolean-arrow');
    t.end();
});

test('printer: merge-tuples: no report: is', (t) => {
    t.noReport('is');
    t.end();
});

test('printer: merge-tuples: no report: function', (t) => {
    t.noReport('function');
    t.end();
});

test('printer: merge-tuples: no report: loop', (t) => {
    t.noReport('loop');
    t.end();
});

test('printer: merge-tuples: transform: alias', (t) => {
    t.transform('alias');
    t.end();
});
