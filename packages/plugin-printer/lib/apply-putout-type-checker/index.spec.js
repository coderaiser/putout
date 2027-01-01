import {createTest} from '@putout/test';
import * as plugin from './index.js';

const test = createTest(import.meta.url, {
    plugins: [
        ['apply-putout-type-checker', plugin],
    ],
});

test('printer: apply-putout-type-checker: report', (t) => {
    t.report('apply-putout-type-checker', `Use '@putout/type-checker' instead of '@putout/printer/type-checker'`);
    t.end();
});

test('printer: apply-putout-type-checker: transform', (t) => {
    t.transform('apply-putout-type-checker');
    t.end();
});
