import {createTest} from '@putout/test';
import * as plugin from './index.js';

const test = createTest(import.meta.url, {
    plugins: [
        ['remove-useless-success', plugin],
    ],
});

test('printer: remove-useless-success: report', (t) => {
    t.report('remove-useless-success', `'-: node.properties.0 -> !ObjectMethod' -> '+: node.properties.0 -> ObjectMethod'`);
    t.end();
});

test('printer: remove-useless-success: transform', (t) => {
    t.transform('remove-useless-success');
    t.end();
});

test('printer: remove-useless-success: transform: remove-useless-success-not', (t) => {
    t.transform('remove-useless-success-not');
    t.end();
});

test('printer: remove-useless-success: no report: no-success', (t) => {
    t.noReport('no-success');
    t.end();
});

test('printer: remove-useless-success: no report: no-previous', (t) => {
    t.noReport('no-previous');
    t.end();
});

test('printer: remove-useless-success: no report: no-not', (t) => {
    t.noReport('no-not');
    t.end();
});

test('printer: remove-useless-success: no report: not-string', (t) => {
    t.noReport('not-string');
    t.end();
});

test('printer: remove-useless-success: no report: not-type-checker', (t) => {
    t.noReport('not-type-checker');
    t.end();
});

test('printer: remove-useless-success: transform: remove-useless-success-fn', (t) => {
    t.transform('remove-useless-success-fn');
    t.end();
});

test('printer: remove-useless-success: report: remove-useless-success-comparison', (t) => {
    t.report('remove-useless-success-comparison', `'-: referencePaths.length', '=' -> '+: referencePaths.length', '!='`);
    t.end();
});

test('printer: remove-useless-success: transform: remove-useless-success-comparison', (t) => {
    t.transform('remove-useless-success-comparison');
    t.end();
});

test('printer: remove-useless-success: no report: not-comparison', (t) => {
    t.noReport('not-comparison');
    t.end();
});

test('printer: remove-useless-success: report: remove-useless-success-boolean', (t) => {
    t.report('remove-useless-success-boolean', `'-: node.specifiers.length -> +' -> '+: node.specifiers.length -> -'`);
    t.end();
});

test('printer: remove-useless-success: transform: remove-useless-success-boolean', (t) => {
    t.transform('remove-useless-success-boolean');
    t.end();
});

test('printer: remove-useless-success: report: remove-useless-success-falsy', (t) => {
    t.report('remove-useless-success-falsy', `'-: node.specifiers.length -> -' -> '+: node.specifiers.length -> +'`);
    t.end();
});

test('printer: remove-useless-success: transform: remove-useless-success-falsy', (t) => {
    t.transform('remove-useless-success-falsy');
    t.end();
});
