import {createTest} from '@putout/test';
import * as plugin from './index.js';

const test = createTest(import.meta.url, {
    plugins: [
        ['add-dependency', plugin],
    ],
});

const options = {
    name: 'libcst',
    version: '1.9',
};

test('plugin-pyproject: add-dependency: report', (t) => {
    t.reportWithOptions('add-dependency', `Add 'libcst>=1.9' to 'project.dependencies'`, options);
    t.end();
});

test('plugin-pyproject: add-dependency: transform with options', (t) => {
    t.transformWithOptions('add-dependency', options);
    t.end();
});

test('plugin-pyproject: add-dependency: transform with options: no-dependencies', (t) => {
    t.transformWithOptions('no-dependencies', options);
    t.end();
});

test('plugin-pyproject: add-dependency: transform with options: no-project', (t) => {
    t.transformWithOptions('no-project', options);
    t.end();
});

test('plugin-pyproject: add-dependency: transform with options: add-dependency-dev', (t) => {
    t.transformWithOptions('add-dependency-dev', {
        ...options,
        dev: true,
    });
    t.end();
});

test('plugin-pyproject: add-dependency: transform with options: add-dependency-group', (t) => {
    t.transformWithOptions('add-dependency-group', {
        ...options,
        group: 'lint',
    });
    t.end();
});

test('plugin-pyproject: add-dependency: transform with options: add-dependency-exact', (t) => {
    t.transformWithOptions('add-dependency-exact', {
        ...options,
        exact: true,
    });
    t.end();
});

test('plugin-pyproject: add-dependency: no report: no options', (t) => {
    t.noReport('add-dependency');
    t.end();
});

test('plugin-pyproject: add-dependency: no report with options: present', (t) => {
    t.noReportWithOptions('present', options);
    t.end();
});

test('plugin-pyproject: add-dependency: no report with options: present-in-group', (t) => {
    t.noReportWithOptions('present-in-group', options);
    t.end();
});

test('plugin-pyproject: add-dependency: no report after transform', (t) => {
    t.noReportAfterTransformWithOptions('add-dependency', options);
    t.end();
});
