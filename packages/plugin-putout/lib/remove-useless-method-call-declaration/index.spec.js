import {createTest} from '@putout/test';
import * as plugin from './index.js';

const test = createTest(import.meta.url, {
    plugins: [
        ['remove-useless-method-call-declaration', plugin],
    ],
});

test('putout: remove-useless-method-call-declaration: report', (t) => {
    t.report('remove-useless-method-call-declaration', `Avoid useless method-call declaration`);
    t.end();
});

test('putout: remove-useless-method-call-declaration: transform', (t) => {
    t.transform('remove-useless-method-call-declaration');
    t.end();
});

test('putout: remove-useless-method-call-declaration: no report: not-same-name', (t) => {
    t.noReport('not-same-name');
    t.end();
});

test('putout: remove-useless-method-call-declaration: no report: different-object', (t) => {
    t.noReport('different-object');
    t.end();
});

test('putout: remove-useless-method-call-declaration: no report: with-arg', (t) => {
    t.noReport('with-arg');
    t.end();
});

test('putout: remove-useless-method-call-declaration: no report: two-params', (t) => {
    t.noReport('two-params');
    t.end();
});

test('putout: remove-useless-method-call-declaration: no report: block-body', (t) => {
    t.noReport('block-body');
    t.end();
});

test('putout: remove-useless-method-call-declaration: no report: not-type', (t) => {
    t.noReport('not-type');
    t.end();
});
