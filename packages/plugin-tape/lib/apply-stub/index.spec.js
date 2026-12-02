import {createTest} from '@putout/test';
import {montag} from 'montag';
import * as applyStub from './index.js';

const test = createTest(import.meta.url, {
    plugins: [
        ['tape/apply-stub', applyStub],
    ],
});

test('plugin-tape: apply-stub: report: fn', (t) => {
    const result = 'fn';
    const expected = montag`
        Use 'stub()' instead of creating a function
    `;
    
    t.report(result, expected);
    t.end();
});

test('plugin-tape: apply-stub: transform: fn', (t) => {
    t.transform('fn');
    t.end();
});

test('plugin-tape: apply-stub: transform: no-var', (t) => {
    t.transform('no-var');
    t.end();
});

test('plugin-tape: apply-stub: transform: async', (t) => {
    t.transform('async');
    t.end();
});

test('plugin-tape: apply-stub: no report: call', (t) => {
    t.noReport('call');
    t.end();
});

test('plugin-tape: apply-stub: no report: await', (t) => {
    t.noReport('await');
    t.end();
});

test('plugin-tape: apply-stub: no report: array-await', (t) => {
    t.noReport('array-await');
    t.end();
});
