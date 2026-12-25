import {createTest} from '@putout/test';
import * as plugin from './index.js';

const test = createTest(import.meta.url, {
    plugins: [
        ['add-missing-tuples', plugin],
    ],
});

test('printer: add-missing-tuples: report', (t) => {
    t.report('add-missing-tuples', `Add missing tuple around: '- : -> !StringLiteral'`);
    t.end();
});

test('printer: add-missing-tuples: transform', (t) => {
    t.transform('add-missing-tuples');
    t.end();
});

test('printer: add-missing-tuples: transform: identifier', (t) => {
    t.transform('identifier');
    t.end();
});

test('printer: add-missing-tuples: transform: call', (t) => {
    t.transform('call');
    t.end();
});

test('printer: add-missing-tuples: transform: type', (t) => {
    t.transform('type');
    t.end();
});

test('printer: add-missing-tuples: no report: not-type-checker', (t) => {
    t.noReport('not-type-checker');
    t.end();
});

test('printer: add-missing-tuples: no report: mixed', (t) => {
    t.noReport('mixed');
    t.end();
});

test('printer: add-missing-tuples: no report: strings', (t) => {
    t.noReport('strings');
    t.end();
});

test('printer: add-missing-tuples: no report: member-callee', (t) => {
    t.noReport('member-callee');
    t.end();
});
