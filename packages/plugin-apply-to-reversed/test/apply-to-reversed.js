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

test('putout: apply-to-reversed: transform: iterable', (t) => {
    t.transform('iterable');
    t.end();
});

test('putout: apply-to-reversed: transform: string', (t) => {
    t.transform('string');
    t.end();
});

test('putout: apply-to-reversed: transform: array', (t) => {
    t.transform('array');
    t.end();
});

test('putout: apply-to-reversed: transform: string-type', (t) => {
    t.transform('string-type');
    t.end();
});
