import {createTest} from '@putout/test';
import * as declareTimers from '../declare-timers/index.js';
import * as plugin from './index.js';

const test = createTest(import.meta.url, {
    plugins: [
        ['apply-await-to-set-timeout', plugin],
    ],
});

test('nodejs: apply-await-to-set-timeout: report', (t) => {
    t.report('apply-await-to-set-timeout', `Use 'await setTimeout()' instead of 'new Promise()'`);
    t.end();
});

test('nodejs: apply-await-to-set-timeout: transform: apply-await-to-set-timeout', (t) => {
    t.transform('apply-await-to-set-timeout');
    t.end();
});

test('nodejs: apply-await-to-set-timeout: transform: block', (t) => {
    t.transform('block');
    t.end();
});

test('nodejs: apply-await-to-set-timeout: transform: imported', (t) => {
    t.transform('imported');
    t.end();
});

test('nodejs: apply-await-to-set-timeout: transform: many', (t) => {
    t.transform('many');
    t.end();
});

test('nodejs: apply-await-to-set-timeout: no report: argument', (t) => {
    t.noReport('argument');
    t.end();
});

test('nodejs: apply-await-to-set-timeout: no report: callback', (t) => {
    t.noReport('callback');
    t.end();
});

test('nodejs: apply-await-to-set-timeout: no report: declared', (t) => {
    t.noReport('declared');
    t.end();
});

test('nodejs: apply-await-to-set-timeout: no report: other-import', (t) => {
    t.noReport('other-import');
    t.end();
});

test('nodejs: apply-await-to-set-timeout: no report: promise-declared', (t) => {
    t.noReport('promise-declared');
    t.end();
});

test('nodejs: apply-await-to-set-timeout: no report: resolve-in-delay', (t) => {
    t.noReport('resolve-in-delay');
    t.end();
});

test('nodejs: apply-await-to-set-timeout: no report: not-awaited', (t) => {
    t.noReport('not-awaited');
    t.end();
});

test('nodejs: apply-await-to-set-timeout: no report: commonjs', (t) => {
    t.noReport('commonjs');
    t.end();
});

test('nodejs: apply-await-to-set-timeout: no report: exports', (t) => {
    t.noReport('exports');
    t.end();
});

const testWithDeclare = createTest(import.meta.url, {
    plugins: [
        ['apply-await-to-set-timeout', plugin],
        ['declare-timers', declareTimers],
    ],
});

testWithDeclare('nodejs: apply-await-to-set-timeout: transform: declare-timers', (t) => {
    t.transform('declare-timers');
    t.end();
});
