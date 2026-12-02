import {createTest} from '@putout/test';
import * as plugin from '../lib/apply-to-reversed.js';

const test = createTest(import.meta.url, {
    plugins: [
        ['apply-to-reversed', plugin],
    ],
});

test('putout: apply-to-reversed: report', (t) => {
    t.report('apply-to-reversed', `Use 'toReversed()' instead of '...reverse()'`);
    t.end();
});

test('putout: apply-to-reversed: transform', (t) => {
    t.transform('apply-to-reversed');
    t.end();
});
