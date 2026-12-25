import {createTest} from '@putout/test';
import {declare} from './declare.js';

const test = createTest(import.meta.url, {
    plugins: [
        ['declare', declare({
            Stats: `import {Stats} from 'node:fs'`,
        })],
    ],
});

test('putout: operator: declare: typescript: no report: type alias', (t) => {
    t.noReport('type-alias');
    t.end();
});

test('putout: operator: declare: typescript: no report: exported type alias', (t) => {
    t.noReport('exported-type-alias');
    t.end();
});

test('putout: operator: declare: typescript: no report: interface', (t) => {
    t.noReport('interface');
    t.end();
});

test('putout: operator: declare: typescript: no report: enum', (t) => {
    t.noReport('enum');
    t.end();
});

test('putout: operator: declare: typescript: no report: namespace', (t) => {
    t.noReport('namespace');
    t.end();
});

test('putout: operator: declare: typescript: no report: block', (t) => {
    t.noReport('block');
    t.end();
});

test('putout: operator: declare: typescript: no report: declare function', (t) => {
    t.noReport('declare-function');
    t.end();
});

test('putout: operator: declare: typescript: no report: declare class', (t) => {
    t.noReport('declare-class');
    t.end();
});

test('putout: operator: declare: typescript: no report: type parameter', (t) => {
    t.noReport('type-parameter');
    t.end();
});

test('putout: operator: declare: typescript: report: another scope', (t) => {
    t.report('another-scope', `Declare 'Stats', it referenced but not defined`);
    t.end();
});
