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

test('plugin-tape: apply-stub: transform: declaration', (t) => {
    t.transform('declaration');
    t.end();
});

test('plugin-tape: apply-stub: no report: declaration-body', (t) => {
    t.noReport('declaration-body');
    t.end();
});

test('plugin-tape: apply-stub: no report: declaration-params', (t) => {
    t.noReport('declaration-params');
    t.end();
});

test('plugin-tape: apply-stub: no report: declaration-async', (t) => {
    t.noReport('declaration-async');
    t.end();
});

test('plugin-tape: apply-stub: no report: declaration-generator', (t) => {
    t.noReport('declaration-generator');
    t.end();
});

test('plugin-tape: apply-stub: no report: declaration-export', (t) => {
    t.noReport('declaration-export');
    t.end();
});

test('plugin-tape: apply-stub: no report: declaration-export-default', (t) => {
    t.noReport('declaration-export-default');
    t.end();
});

test('plugin-tape: apply-stub: no report: declaration-used-before', (t) => {
    t.noReport('declaration-used-before');
    t.end();
});

test('plugin-tape: apply-stub: no report: declaration-outside-test', (t) => {
    t.noReport('declaration-outside-test');
    t.end();
});

test('plugin-tape: apply-stub: no report: declaration-directive', (t) => {
    t.noReport('declaration-directive');
    t.end();
});

test('plugin-tape: apply-stub: no report: await-member', (t) => {
    t.noReport('await-member');
    t.end();
});

test('plugin-tape: apply-stub: no report: member-call', (t) => {
    t.noReport('member-call');
    t.end();
});

test('plugin-tape: apply-stub: no report: identifier', (t) => {
    t.noReport('identifier');
    t.end();
});

test('plugin-tape: apply-stub: no report: array-call', (t) => {
    t.noReport('array-call');
    t.end();
});

test('plugin-tape: apply-stub: no report: object-call', (t) => {
    t.noReport('object-call');
    t.end();
});

test('plugin-tape: apply-stub: no report: object-spread', (t) => {
    t.noReport('object-spread');
    t.end();
});

test('plugin-tape: apply-stub: transform: constants', (t) => {
    t.transform('constants');
    t.end();
});
