import {createTest} from '@putout/test';
import * as plugin from './index.js';

const test = createTest(import.meta.url, {
    plugins: [
        ['remove-useless-colon', plugin],
    ],
});

test('printer: remove-useless-colon: report', (t) => {
    t.report('remove-useless-colon', `Remove useless colon: '+:' -> '+'`);
    t.end();
});

test('printer: remove-useless-colon: transform', (t) => {
    t.transform('remove-useless-colon');
    t.end();
});
