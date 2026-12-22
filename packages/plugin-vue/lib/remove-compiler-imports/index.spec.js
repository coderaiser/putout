import {createTest} from '@putout/test';
import * as vue from '../index.js';

const test = createTest(import.meta.url, {
    plugins: [
        ['vue', vue],
    ],
});

test('plugin-vue: remove-compiler-imports: report: alone', (t) => {
    t.report('alone', 'Compiler macro "defineProps" does not need to be imported');
    t.end();
});

test('plugin-vue: remove-compiler-imports: transform: alone', (t) => {
    t.transform('alone');
    t.end();
});

test('plugin-vue: remove-compiler-imports: transform: mixed', (t) => {
    t.transform('mixed');
    t.end();
});

test('plugin-vue: remove-compiler-imports: no transform: ref', (t) => {
    t.noTransform('ref');
    t.end();
});

test('plugin-vue: remove-compiler-imports: no transform: other', (t) => {
    t.noTransform('other');
    t.end();
});

test('plugin-vue: remove-compiler-imports: no transform: alias', (t) => {
    t.noTransform('alias');
    t.end();
});

test('plugin-vue: remove-compiler-imports: no transform: default', (t) => {
    t.noTransform('default');
    t.end();
});
