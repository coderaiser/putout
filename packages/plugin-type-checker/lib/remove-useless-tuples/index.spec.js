import {createTest} from '@putout/test';
import * as plugin from './index.js';

const test = createTest(import.meta.url, {
    plugins: [
        ['remove-useless-tuples', plugin],
    ],
});

test('printer: remove-useless-tuples: report', (t) => {
    t.report('remove-useless-tuples', `Remove useless tuple from: ['- : -> BlockStatement']`);
    t.end();
});

test('printer: remove-useless-tuples: transform', (t) => {
    t.transform('remove-useless-tuples');
    t.end();
});

test('printer: remove-useless-tuples: transform: one-element-tuple', (t) => {
    t.transform('one-element-tuple');
    t.end();
});

test('printer: remove-useless-tuples: no report: comparison', (t) => {
    t.noReport('comparison');
    t.end();
});

test('printer: remove-useless-tuples: no report: member-callee', (t) => {
    t.noReport('member-callee');
    t.end();
});
