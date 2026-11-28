import {createTest} from '@putout/test';
import * as plugin from './index.js';

const test = createTest(import.meta.url, {
    plugins: [
        ['remove-useless-arrow', plugin],
    ],
});

test('printer: remove-useless-arrow: report', (t) => {
    t.report('remove-useless-arrow', `Remove useless arrow: '+: parentPath -> -> ArrayExpression' -> '+: parentPath -> ArrayExpression'`);
    t.end();
});

test('printer: remove-useless-arrow: transform', (t) => {
    t.transform('remove-useless-arrow');
    t.end();
});

test('printer: remove-useless-arrow: transform: in-place-of-not', (t) => {
    t.transform('in-place-of-not');
    t.end();
});

test('printer: remove-useless-arrow: no report: no-array', (t) => {
    t.noReport('no-array');
    t.end();
});

test('printer: remove-useless-arrow: no report: useful', (t) => {
    t.noReport('useful');
    t.end();
});

test('printer: remove-useless-arrow: no transform: not-type-checker', (t) => {
    t.noTransform('not-type-checker');
    t.end();
});
