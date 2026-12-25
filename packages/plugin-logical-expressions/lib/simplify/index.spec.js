import {createTest} from '@putout/test';
import * as simplifyLogicalExpression from './index.js';

const test = createTest(import.meta.url, {
    plugins: [
        ['simplify-logical-expression', simplifyLogicalExpression],
    ],
});

test('plugin-simplify-logical-expression: report: not', (t) => {
    t.report('not', 'Simplify logical expression');
    t.end();
});

test('plugin-simplify-logical-expression: transform: not', (t) => {
    t.transform('not');
    t.end();
});

test('plugin-simplify-logical-expression: transform: wrong-not', (t) => {
    t.transform('wrong-not');
    t.end();
});

test('plugin-simplify-logical-expression: transform: instanceof', (t) => {
    t.transform('instanceof');
    t.end();
});

test('plugin-simplify-logical-expression: transform: in', (t) => {
    t.transform('in');
    t.end();
});

test('plugin-simplify-logical-expression: transform: duplicate', (t) => {
    t.transform('duplicate');
    t.end();
});

test('plugin-simplify-logical-expression: transform: array', (t) => {
    t.transform('array');
    t.end();
});

test('plugin-simplify-logical-expression: transform: object', (t) => {
    t.transform('object');
    t.end();
});

test('plugin-simplify-logical-expression: transform: same', (t) => {
    t.transform('same');
    t.end();
});

test('plugin-simplify-logical-expression: transform: not-not-equal', (t) => {
    t.transform('not-not-equal');
    t.end();
});

test('plugin-simplify-logical-expression: transform: block', (t) => {
    t.transform('block');
    t.end();
});

test('plugin-simplify-logical-expression: transform: not-condition', (t) => {
    t.transform('not-condition');
    t.end();
});

test('plugin-simplify-logical-expression: transform: constructor', (t) => {
    t.transform('constructor');
    t.end();
});

test('plugin-simplify-logical-expression: transform: and', (t) => {
    t.transform('and');
    t.end();
});

test('plugin-simplify-logical-expression: transform: or-and-or', (t) => {
    t.transform('or-and-or');
    t.end();
});

test('plugin-simplify-logical-expression: no transform: jsx', (t) => {
    t.noTransform('jsx');
    t.end();
});

test('plugin-simplify-logical-expression: no transform: boolean-value', (t) => {
    t.noTransform('boolean-value');
    t.end();
});

test('plugin-simplify-logical-expression: transform: boolean-condition', (t) => {
    t.transform('boolean-condition');
    t.end();
});
