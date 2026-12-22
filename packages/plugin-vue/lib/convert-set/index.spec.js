import {createTest} from '@putout/test';
import * as vue from '../index.js';

const test = createTest(import.meta.url, {
    plugins: [
        ['vue', vue],
    ],
});

test('plugin-vue: convert-set: report: vue-set', (t) => {
    t.report('vue-set', 'Use "a[b] = c" instead of "set()"');
    t.end();
});

test('plugin-vue: convert-set: transform: vue-set', (t) => {
    t.transform('vue-set');
    t.end();
});

test('plugin-vue: convert-set: transform: this-set', (t) => {
    t.transform('this-set');
    t.end();
});

test('plugin-vue: convert-set: no transform: map', (t) => {
    t.noTransform('map');
    t.end();
});

test('plugin-vue: convert-set: no transform: delete', (t) => {
    t.noTransform('delete');
    t.end();
});
