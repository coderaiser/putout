import {createTest} from '@putout/test';
import * as tryToCatch from './index.js';

const test = createTest(import.meta.url, {
    plugins: [
        ['try-to-catch', tryToCatch],
    ],
});

test('plugin-try-catch: async: report: try-to-catch', (t) => {
    t.report('try-to-catch', `Use 'await tryToCatch()' instead of 'await' in 'try-catch' block`);
    t.end();
});

test('plugin-try-catch: async: transform: try-to-catch', (t) => {
    t.transform('try-to-catch');
    t.end();
});

test('plugin-try-catch: async: transform: couple', (t) => {
    t.transform('couple');
    t.end();
});

test('plugin-try-catch: async: transform: no-error', (t) => {
    t.transform('no-error');
    t.end();
});

test('plugin-try-catch: async: transform: types', (t) => {
    t.transform('types');
    t.end();
});

test('plugin-try-catch: async: no report: return', (t) => {
    t.noReport('return');
    t.end();
});

test('plugin-try-catch: async: no report: no-await', (t) => {
    t.noReport('no-await');
    t.end();
});

test('plugin-try-catch: async: no transform: finalizer', (t) => {
    t.noTransform('finalizer');
    t.end();
});

test('plugin-try-catch: async: transform: no-param', (t) => {
    t.transform('no-param');
    t.end();
});

test('plugin-try-catch: async: transform: member', (t) => {
    t.transform('member');
    t.end();
});

test('plugin-try-catch: async: no report: no-exit', (t) => {
    t.noReport('no-exit');
    t.end();
});

test('plugin-try-catch: async: no report: no-call', (t) => {
    t.noReport('no-call');
    t.end();
});

test('plugin-try-catch: async: transform: safe', (t) => {
    t.transform('safe');
    t.end();
});

test('plugin-try-catch: async: no report: next-call', (t) => {
    t.noReport('next-call');
    t.end();
});

test('plugin-try-catch: async: no report: global', (t) => {
    t.noReport('global');
    t.end();
});

test('plugin-try-catch: async: no report: template', (t) => {
    t.noReport('template');
    t.end();
});

test('plugin-try-catch: async: no report: const-assign', (t) => {
    t.noReport('const-assign');
    t.end();
});

test('plugin-try-catch: async: no report: compound', (t) => {
    t.noReport('compound');
    t.end();
});

test('plugin-try-catch: async: no report: global-assign', (t) => {
    t.noReport('global-assign');
    t.end();
});

test('plugin-try-catch: async: no report: if-statement', (t) => {
    t.noReport('if-statement');
    t.end();
});

test('plugin-try-catch: async: transform: bare-return', (t) => {
    t.transform('bare-return');
    t.end();
});

test('plugin-try-catch: async: transform: plain-template', (t) => {
    t.transform('plain-template');
    t.end();
});

test('plugin-try-catch: async: transform: throw', (t) => {
    t.transform('throw');
    t.end();
});
