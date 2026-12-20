import {createTest} from '@putout/test';
import * as plugin from './index.js';

const test = createTest(import.meta.url, {
    plugins: [
        ['apply-number-to-boolean-literal', plugin],
    ],
});

test('putout: apply-number-to-boolean-literal: report', (t) => {
    t.report('apply-number-to-boolean-literal', `Use 'Number(node.value)' instead of 'Number(Boolean(node.value))': 'node.value' is boolean inside 'BooleanLiteral'`);
    t.end();
});

test('putout: apply-number-to-boolean-literal: transform', (t) => {
    t.transform('apply-number-to-boolean-literal');
    t.end();
});

test('putout: apply-number-to-boolean-literal: no report: identifier', (t) => {
    t.noReport('identifier');
    t.end();
});

test('putout: apply-number-to-boolean-literal: no report: other-value', (t) => {
    t.noReport('other-value');
    t.end();
});

test('putout: apply-number-to-boolean-literal: no report: no-param', (t) => {
    t.noReport('no-param');
    t.end();
});

test('putout: apply-number-to-boolean-literal: no report: boolean', (t) => {
    t.noReport('boolean');
    t.end();
});
