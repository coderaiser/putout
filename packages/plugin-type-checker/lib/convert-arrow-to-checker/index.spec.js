import {createTest} from '@putout/test';
import * as plugin from './index.js';

const test = createTest(import.meta.url, {
    plugins: [
        ['convert-arrow-to-checker', plugin],
    ],
});

test('printer: convert-arrow-to-checker: report: positive', (t) => {
    t.report('positive', `Convert arrow to checker: '+: node.expressions.0', isChainExpression`);
    t.end();
});

test('printer: convert-arrow-to-checker: transform: negated', (t) => {
    t.transform('negated');
    t.end();
});

test('printer: convert-arrow-to-checker: transform: positive', (t) => {
    t.transform('positive');
    t.end();
});

test('printer: convert-arrow-to-checker: transform: path-param', (t) => {
    t.transform('path-param');
    t.end();
});

test('printer: convert-arrow-to-checker: transform: node-itself', (t) => {
    t.transform('node-itself');
    t.end();
});

test('printer: convert-arrow-to-checker: transform: path-itself', (t) => {
    t.transform('path-itself');
    t.end();
});

test('printer: convert-arrow-to-checker: transform: destructuring', (t) => {
    t.transform('destructuring');
    t.end();
});

test('printer: convert-arrow-to-checker: no report: skipped', (t) => {
    t.noReport('skipped');
    t.end();
});
