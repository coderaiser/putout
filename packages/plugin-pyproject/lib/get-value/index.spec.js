import {createTest} from '@putout/test';
import * as plugin from './index.js';

const test = createTest(import.meta.url, {
    plugins: [
        ['get-value', plugin],
    ],
});

test('plugin-pyproject: get-value: report: string', (t) => {
    t.reportWithOptions('get-value', '"splin"', {
        path: ['project', 'name'],
    });
    t.end();
});

test('plugin-pyproject: get-value: report: array', (t) => {
    t.reportWithOptions('get-value', '["libcst>=1.9","rich>=13"]', {
        path: ['project', 'dependencies'],
    });
    t.end();
});

test('plugin-pyproject: get-value: report: object', (t) => {
    t.reportWithOptions('get-value', '{"Repository":"https://github.com/coderaiser/splin"}', {
        path: ['project', 'urls'],
    });
    t.end();
});

test('plugin-pyproject: get-value: report: key with colon', (t) => {
    t.reportWithOptions('get-value', '{"sequence":["a","b"]}', {
        path: [
            'tool',
            'poe',
            'tasks',
            'fix:lint',
        ],
    });
    t.end();
});

test('plugin-pyproject: get-value: no report: no options', (t) => {
    t.noReport('get-value');
    t.end();
});

test('plugin-pyproject: get-value: no report with options: empty path', (t) => {
    t.noReportWithOptions('get-value', {
        path: [],
    });
    t.end();
});

test('plugin-pyproject: get-value: no report with options: path not found', (t) => {
    t.noReportWithOptions('get-value', {
        path: ['project', 'version'],
    });
    t.end();
});

test('plugin-pyproject: get-value: no report with options: table not found', (t) => {
    t.noReportWithOptions('get-value', {
        path: ['dependency-groups', 'dev'],
    });
    t.end();
});

test('plugin-pyproject: get-value: no transform with options', (t) => {
    t.noTransformWithOptions('get-value', {
        path: ['project', 'name'],
    });
    t.end();
});
