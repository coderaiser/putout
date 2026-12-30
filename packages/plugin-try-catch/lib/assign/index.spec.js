import {createTest} from '@putout/test';
import * as assign from './index.js';

const test = createTest(import.meta.url, {
    plugins: [
        ['assign', assign],
    ],
});

test('plugin-try-catch: assign: report', (t) => {
    t.report('assign', `Use 'const [error, result] = await tryToCatch()' instead of assignment in 'try-catch' block`);
    t.end();
});

test('plugin-try-catch: assign: transform', (t) => {
    t.transform('assign');
    t.end();
});

test('plugin-try-catch: assign: transform: finally', (t) => {
    t.transform('finally');
    t.end();
});

test('plugin-try-catch: assign: transform: empty', (t) => {
    t.transform('empty');
    t.end();
});

test('plugin-try-catch: assign: no report: unsafe-finally', (t) => {
    t.noReport('unsafe-finally');
    t.end();
});

test('plugin-try-catch: assign: no report: used-in-catch', (t) => {
    t.noReport('used-in-catch');
    t.end();
});

test('plugin-try-catch: assign: no report: reassigned', (t) => {
    t.noReport('reassigned');
    t.end();
});

test('plugin-try-catch: assign: no report: not-declared', (t) => {
    t.noReport('not-declared');
    t.end();
});

test('plugin-try-catch: assign: transform: bound', (t) => {
    t.transform('bound');
    t.end();
});

test('plugin-try-catch: assign: no report: statement-finally', (t) => {
    t.noReport('statement-finally');
    t.end();
});

test('plugin-try-catch: assign: no report: member-left', (t) => {
    t.noReport('member-left');
    t.end();
});
