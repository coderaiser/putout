import {createTest} from '@putout/test';
import * as dependencyInjection from '../lib/index.js';

const test = createTest(import.meta.url, {
    plugins: [
        ['dependency-injection', dependencyInjection],
    ],
});

test('plugin-dependency-injection: report: remove-unused', (t) => {
    t.report('remove-unused', `Avoid unused injection: 'seasonService'`);
    t.end();
});

test('plugin-dependency-injection: transform: remove-unused', (t) => {
    t.transform('remove-unused');
    t.end();
});

test('plugin-dependency-injection: transform: remove-unused: default-value', (t) => {
    t.transform('default-value');
    t.end();
});

test('plugin-dependency-injection: no report: used-this', (t) => {
    t.noReport('used-this');
    t.end();
});

test('plugin-dependency-injection: no report: used-computed', (t) => {
    t.noReport('used-computed');
    t.end();
});

test('plugin-dependency-injection: no report: used-destructuring', (t) => {
    t.noReport('used-destructuring');
    t.end();
});

test('plugin-dependency-injection: no report: used-alias', (t) => {
    t.noReport('used-alias');
    t.end();
});

test('plugin-dependency-injection: no report: used-constructor', (t) => {
    t.noReport('used-constructor');
    t.end();
});

test('plugin-dependency-injection: no report: dynamic-access', (t) => {
    t.noReport('dynamic-access');
    t.end();
});

test('plugin-dependency-injection: no report: public', (t) => {
    t.noReport('public');
    t.end();
});

test('plugin-dependency-injection: no report: not-decorated', (t) => {
    t.noReport('not-decorated');
    t.end();
});
