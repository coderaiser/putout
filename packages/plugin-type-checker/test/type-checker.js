import {createTest} from '@putout/test';
import * as typeChecker from '../lib/index.js';

const test = createTest(import.meta.url, {
    plugins: [
        ['type-checker', typeChecker],
    ],
});

test('type-checker: transform: remove-trailing-spaces', (t) => {
    t.transform('remove-trailing-spaces');
    t.end();
});

test('type-checker: transform: add-missing-spaces', (t) => {
    t.transform('add-missing-spaces');
    t.end();
});

test('type-checker: transform: remove-useless-spaces', (t) => {
    t.transform('remove-useless-spaces');
    t.end();
});

test('type-checker: transform: check-type-passed', (t) => {
    t.transform('check-type-passed');
    t.end();
});

test('type-checker: transform: add-missing-tuples', (t) => {
    t.transform('add-missing-tuples');
    t.end();
});

test('type-checker: transform: remove-useless-tuples', (t) => {
    t.transform('remove-useless-tuples');
    t.end();
});

test('type-checker: transform: merge-tuples', (t) => {
    t.transform('merge-tuples');
    t.end();
});

test('type-checker: transform: add-missing-colon', (t) => {
    t.transform('add-missing-colon');
    t.end();
});

test('type-checker: transform: remove-useless-colon', (t) => {
    t.transform('remove-useless-colon');
    t.end();
});

test('type-checker: transform: remove-useless-not', (t) => {
    t.transform('remove-useless-not');
    t.end();
});

test('type-checker: transform: reverse-comparison', (t) => {
    t.transform('reverse-comparison');
    t.end();
});

test('type-checker: transform: remove-useless-path', (t) => {
    t.transform('remove-useless-path');
    t.end();
});

test('type-checker: transform: remove-useless-arrow', (t) => {
    t.transform('remove-useless-arrow');
    t.end();
});

test('type-checker: transform: add-missing-arrow', (t) => {
    t.transform('add-missing-arrow');
    t.end();
});

test('type-checker: transform: apply-boolean-operator', (t) => {
    t.transform('apply-boolean-operator');
    t.end();
});

test('type-checker: transform: remove-useless-success', (t) => {
    t.transform('remove-useless-success');
    t.end();
});

test('type-checker: transform: convert-arrow-to-checker', (t) => {
    t.transform('convert-arrow-to-checker');
    t.end();
});

test('type-checker: transform: apply', (t) => {
    t.transform('apply');
    t.end();
});

test('plugin-type-checker: transform: split-tuples', (t) => {
    t.transform('split-tuples');
    t.end();
});

test('plugin-type-checker: transform: split-tuples: split-tuples-many', (t) => {
    t.transform('split-tuples-many');
    t.end();
});

test('plugin-type-checker: transform: shorten-import', (t) => {
    t.transform('shorten-import');
    t.end();
});
