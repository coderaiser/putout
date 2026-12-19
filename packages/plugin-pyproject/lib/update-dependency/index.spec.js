import {createTest} from '@putout/test';
import * as plugin from './index.js';

const test = createTest(import.meta.url, {
    plugins: [
        ['update-dependency', plugin],
    ],
});

const options = {
    name: 'libcst',
    version: '1.10',
};

test('plugin-pyproject: update-dependency: report', (t) => {
    t.reportWithOptions('update-dependency', `Update 'libcst>=1.9' to 'libcst>=1.10'`, options);
    t.end();
});

test('plugin-pyproject: update-dependency: transform with options', (t) => {
    t.transformWithOptions('update-dependency', options);
    t.end();
});

test('plugin-pyproject: update-dependency: transform with options: exact', (t) => {
    t.transformWithOptions('exact', {
        ...options,
        exact: true,
    });
    t.end();
});

test('plugin-pyproject: update-dependency: no report: no options', (t) => {
    t.noReport('update-dependency');
    t.end();
});

test('plugin-pyproject: update-dependency: no report with options: same', (t) => {
    t.noReportWithOptions('same', options);
    t.end();
});

test('plugin-pyproject: update-dependency: no report with options: absent', (t) => {
    t.noReportWithOptions('absent', options);
    t.end();
});

test('plugin-pyproject: update-dependency: no report with options: no-project', (t) => {
    t.noReportWithOptions('no-project', options);
    t.end();
});

test('plugin-pyproject: update-dependency: no report after transform', (t) => {
    t.noReportAfterTransformWithOptions('update-dependency', options);
    t.end();
});
