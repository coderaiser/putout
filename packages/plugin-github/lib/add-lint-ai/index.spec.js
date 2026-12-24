import {createTest} from '@putout/test';
import * as plugin from './index.js';

const test = createTest(import.meta.url, {
    plugins: [
        ['add-lint-ai', plugin],
    ],
});

test('plugin-github: add-lint-ai: report', (t) => {
    t.report('add-lint-ai', `Add 'Lint AI'`);
    t.end();
});

test('plugin-github: add-lint-ai: transform', (t) => {
    t.transform('add-lint-ai');
    t.end();
});

test('plugin-github: add-lint-ai: no report: exists', (t) => {
    t.noReport('exists');
    t.end();
});

test('plugin-github: add-lint-ai: no report: no-lint', (t) => {
    t.noReport('no-lint');
    t.end();
});

test('plugin-github: add-lint-ai: no report: no-steps', (t) => {
    t.noReport('no-steps');
    t.end();
});
