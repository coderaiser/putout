import {createTest} from '@putout/test';
import * as plugin from './index.js';

const test = createTest(import.meta.url, {
    plugins: [
        ['apply-compare-any', plugin],
    ],
});

test('putout: apply-compare-any: report', (t) => {
    t.report('apply-compare-any', `Use 'compareAny()' instead of '||' with 'compare()'`);
    t.end();
});

test('putout: apply-compare-any: transform', (t) => {
    t.transform('apply-compare-any');
    t.end();
});

test('putout: apply-compare-any: transform: several', (t) => {
    t.transform('several');
    t.end();
});

test('putout: apply-compare-any: no report: different-path', (t) => {
    t.noReport('different-path');
    t.end();
});

test('putout: apply-compare-any: no report: not-array', (t) => {
    t.noReport('not-array');
    t.end();
});
