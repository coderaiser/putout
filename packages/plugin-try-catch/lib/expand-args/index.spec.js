import {createTest} from '@putout/test';
import * as declareBeforeReference from '@putout/plugin-declare-before-reference';
import * as convert from './index.js';

const test = createTest(import.meta.url, {
    plugins: [
        ['tape/expand-try-catch-arguments', convert],
    ],
});

test('plugin-tape: expand-try-catch-arguments: report: try-catch', (t) => {
    t.report('try-catch', `Expand 'tryCatch()' arguments`);
    t.end();
});

test('plugin-tape: expand-try-catch-arguments: transform: try-catch', (t) => {
    t.transform('try-catch');
    t.end();
});

test('plugin-tape: expand-try-catch-arguments: transform: arg', (t) => {
    t.transform('arg');
    t.end();
});

test('plugin-tape: expand-try-catch-arguments: not-fn', (t) => {
    t.noTransform('not-fn');
    t.end();
});

test('plugin-tape: expand-try-catch-arguments: not-call', (t) => {
    t.noTransform('not-call');
    t.end();
});

test('plugin-try-catch: expand-args: chained-call', (t) => {
    t.noTransform('chained-call');
    t.end();
});

test('plugin-try-catch: expand-args: spread-array', (t) => {
    t.noTransform('spread-array');
    t.end();
});

test('plugin-tape: expand-try-catch-arguments: no-expand', (t) => {
    t.noReport('no-expand');
    t.end();
});

test('plugin-tape: expand-try-catch-arguments: scope', (t) => {
    t.transform('scope');
    t.end();
});

test('plugin-tape: expand-try-catch-arguments: object', (t) => {
    t.transform('object');
    t.end();
});

test('plugin-try-catch: expand-args: transform: declare-before-reference', (t) => {
    t.transform('declare-before-reference', {
        'declare-before-reference': declareBeforeReference,
    });
    t.end();
});

test('plugin-try-catch: expand-args: no report after transform: declare-before-reference', (t) => {
    t.noReportAfterTransform('declare-before-reference', {
        'declare-before-reference': declareBeforeReference,
    });
    t.end();
});

test('plugin-try-catch: expand-args: no transform: other-argument', (t) => {
    t.noTransform('other-argument');
    t.end();
});

test('plugin-try-catch: expand-args: no transform: call-argument', (t) => {
    t.noTransform('call-argument');
    t.end();
});

test('plugin-try-catch: expand-args: no transform: member-argument', (t) => {
    t.noTransform('member-argument');
    t.end();
});

test('plugin-try-catch: expand-args: no transform: unbound-param', (t) => {
    t.noTransform('unbound-param');
    t.end();
});

test('plugin-try-catch: expand-args: no transform: extra-argument', (t) => {
    t.noTransform('extra-argument');
    t.end();
});

test('plugin-try-catch: expand-args: no transform: pattern-param', (t) => {
    t.noTransform('pattern-param');
    t.end();
});

test('plugin-try-catch: expand-args: no report: spread-property', (t) => {
    t.noReport('spread-property');
    t.end();
});

test('plugin-try-catch: expand-args: no report: computed-property', (t) => {
    t.noReport('computed-property');
    t.end();
});
