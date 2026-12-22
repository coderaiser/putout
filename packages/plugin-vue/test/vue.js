import {createTest} from '@putout/test';
import * as vue from '../lib/index.js';

const test = createTest(import.meta.url, {
    plugins: [
        ['vue', vue],
    ],
});

test('plugin-vue: transform: convert-to-pseudo-class', (t) => {
    t.transform('convert-to-pseudo-class');
    t.end();
});

test('plugin-vue: transform: apply-define-async-component', (t) => {
    t.transform('apply-define-async-component');
    t.end();
});

test('plugin-vue: transform: convert-set', (t) => {
    t.transform('convert-set');
    t.end();
});

test('plugin-vue: transform: convert-transition-classes', (t) => {
    t.transform('convert-transition-classes');
    t.end();
});

test('plugin-vue: transform: remove-compiler-imports', (t) => {
    t.transform('remove-compiler-imports');
    t.end();
});

test('plugin-vue: transform: rename-destroy-hooks', (t) => {
    t.transform('rename-destroy-hooks');
    t.end();
});

test('plugin-vue: transform: rename-scoped-slots', (t) => {
    t.transform('rename-scoped-slots');
    t.end();
});
