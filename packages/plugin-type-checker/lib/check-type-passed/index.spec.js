import {createTest} from '@putout/test';
import * as plugin from './index.js';

const test = createTest(import.meta.url, {
    plugins: [
        ['check-type-passed', plugin],
    ],
});

test('printer: check-type-passed: report', (t) => {
    t.report('check-type-passed', `Unknown type detected: 'WrongType'`);
    t.end();
});

test('printer: check-type-passed: report: type', (t) => {
    t.report('type', `Unknown type detected: 'StringLiteralx'`);
    t.end();
});

test('printer: check-type-passed: report: export-declaration', (t) => {
    const message = [
        `Unknown type detected: 'ExportDeclaration'.`,
        `Use 'ExportAllDeclaration', 'ExportDefaultDeclaration', 'ExportNamedDeclaration' instead`,
    ].join(' ');
    
    t.report('export-declaration', message);
    t.end();
});

test('printer: check-type-passed: no report: selector', (t) => {
    t.noReport('selector');
    t.end();
});

test('printer: check-type-passed: no report: comment-block', (t) => {
    t.noReport('comment-block');
    t.end();
});

test('printer: check-type-passed: no report: is', (t) => {
    t.noReport('is');
    t.end();
});

test('printer: check-type-passed: no report: arrow', (t) => {
    t.noReport('arrow');
    t.end();
});

test('printer: check-type-passed: no report: boolean', (t) => {
    t.noReport('boolean');
    t.end();
});

test('printer: check-type-passed: no report: comparison', (t) => {
    t.noReport('comparison');
    t.end();
});

test('printer: check-type-passed: no transform: not-type-checker', (t) => {
    t.noTransform('not-type-checker');
    t.end();
});

test('printer: check-type-passed: no report: options', (t) => {
    t.noReport('options');
    t.end();
});
