import {createTest} from '@putout/test';
import * as plugin from './index.js';

const test = createTest(import.meta.url, {
    plugins: [
        ['for-of/some', plugin],
    ],
});

test('plugin-for-of: some: report: declare', (t) => {
    t.report('declare', `Use 'for..of' instead of '.some()'`);
    t.end();
});

test('plugin-for-of: some: transform: declare', (t) => {
    t.transform('declare');
    t.end();
});

test('plugin-for-of: some: transform: arrow', (t) => {
    t.transform('arrow');
    t.end();
});

test('plugin-for-of: some: no transform: block', (t) => {
    t.noTransform('block');
    t.end();
});

test('plugin-for-of: some: no transform: call', (t) => {
    t.noTransform('call');
    t.end();
});

test('plugin-for-of: some: no transform: arrow-call', (t) => {
    t.noTransform('arrow-call');
    t.end();
});

test('plugin-for-of: some: no transform: multiple', (t) => {
    t.noTransform('multiple');
    t.end();
});

test('plugin-for-of: some: no transform: pattern', (t) => {
    t.noTransform('pattern');
    t.end();
});

test('plugin-for-of: some: no transform: export', (t) => {
    t.noTransform('export');
    t.end();
});

test('plugin-for-of: some: no transform: unsupported', (t) => {
    t.noTransform('unsupported');
    t.end();
});

test('plugin-for-of: some: no transform: not-arrow-fn', (t) => {
    t.noTransform('not-arrow-fn');
    t.end();
});
