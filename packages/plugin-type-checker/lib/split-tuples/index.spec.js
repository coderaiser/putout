import {createTest} from '@putout/test';
import * as plugin from './index.js';

const test = createTest(import.meta.url, {
    plugins: [
        ['split-tuples', plugin],
    ],
});

test('type-checker: split-tuples: report', (t) => {
    t.report('split-tuples', `Split tuples`);
    t.end();
});

test('type-checker: split-tuples: transform', (t) => {
    t.transform('split-tuples');
    t.end();
});

test('type-checker: split-tuples: transform: split-tuples-many', (t) => {
    t.transform('split-tuples-many');
    t.end();
});

test('type-checker: split-tuples: no report: not-array-element', (t) => {
    t.noReport('not-array-element');
    t.end();
});

test('type-checker: split-tuples: no report: not-call-argument', (t) => {
    t.noReport('not-call-argument');
    t.end();
});

test('type-checker: split-tuples: no report: not-identifier-callee', (t) => {
    t.noReport('not-identifier-callee');
    t.end();
});

test('type-checker: split-tuples: no report: not-glued', (t) => {
    t.noReport('not-glued');
    t.end();
});

test('type-checker: split-tuples: no report: not-computed', (t) => {
    t.noReport('not-computed');
    t.end();
});

test('type-checker: split-tuples: transform: split-tuples-chain', (t) => {
    t.transform('split-tuples-chain');
    t.end();
});
