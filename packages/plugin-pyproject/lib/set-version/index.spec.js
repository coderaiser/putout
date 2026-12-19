import {createTest} from '@putout/test';
import * as plugin from './index.js';

const test = createTest(import.meta.url, {
    plugins: [
        ['set-version', plugin],
    ],
});

const options = {
    version: '0.5.5',
};

test('plugin-pyproject: set-version: report', (t) => {
    t.reportWithOptions('set-version', `Set 'project.version' to '0.5.5'`, options);
    t.end();
});

test('plugin-pyproject: set-version: transform with options', (t) => {
    t.transformWithOptions('set-version', options);
    t.end();
});

test('plugin-pyproject: set-version: no report: no options', (t) => {
    t.noReport('set-version');
    t.end();
});

test('plugin-pyproject: set-version: no report with options: same', (t) => {
    t.noReportWithOptions('same', options);
    t.end();
});

test('plugin-pyproject: set-version: no report with options: dynamic', (t) => {
    t.noReportWithOptions('dynamic', options);
    t.end();
});

test('plugin-pyproject: set-version: no report with options: no-project', (t) => {
    t.noReportWithOptions('no-project', options);
    t.end();
});

test('plugin-pyproject: set-version: no report after transform', (t) => {
    t.noReportAfterTransformWithOptions('set-version', options);
    t.end();
});
