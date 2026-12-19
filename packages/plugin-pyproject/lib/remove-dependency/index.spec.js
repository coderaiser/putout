import {createTest} from '@putout/test';
import * as plugin from './index.js';

const test = createTest(import.meta.url, {
    plugins: [
        ['remove-dependency', plugin],
    ],
});

const options = {
    name: 'libcst',
};

test('plugin-pyproject: remove-dependency: report', (t) => {
    t.reportWithOptions('remove-dependency', `Remove 'libcst>=1.9'`, options);
    t.end();
});

test('plugin-pyproject: remove-dependency: transform with options', (t) => {
    t.transformWithOptions('remove-dependency', options);
    t.end();
});

test('plugin-pyproject: remove-dependency: no report: no options', (t) => {
    t.noReport('remove-dependency');
    t.end();
});

test('plugin-pyproject: remove-dependency: no report with options: absent', (t) => {
    t.noReportWithOptions('absent', options);
    t.end();
});

test('plugin-pyproject: remove-dependency: no report with options: no-project', (t) => {
    t.noReportWithOptions('no-project', options);
    t.end();
});
