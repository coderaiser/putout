import {createTest} from '@putout/test';
import * as plugin from './index.js';

const test = createTest(import.meta.url, {
    plugins: [
        ['remove-useless-is-undefined', plugin],
    ],
});

test('types: remove-useless-is-undefined: report', (t) => {
    t.report('remove-useless-is-undefined', `Avoid useless 'isUndefined'`);
    t.end();
});

test('types: remove-useless-is-undefined: transform', (t) => {
    t.transform('remove-useless-is-undefined');
    t.end();
});

test('types: remove-useless-is-undefined: no report: not-in-spread', (t) => {
    t.noReport('not-in-spread');
    t.end();
});
