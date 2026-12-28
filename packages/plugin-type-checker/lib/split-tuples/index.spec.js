import {createTest} from '@putout/test';
import * as plugin from './index.js';

const test = createTest(import.meta.url, {
    plugins: [
        ['split-tuples', plugin],
    ],
});

test('type-checker: split-tuples: report', (t) => {
    t.report('split-tuples', `Split tuples`);
    t.end();
});

test('type-checker: split-tuples: transform', (t) => {
    t.transform('split-tuples');
    t.end();
});
