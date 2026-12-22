import {createTest} from '@putout/test';
import * as vue from '../index.js';

const test = createTest(import.meta.url, {
    plugins: [
        ['vue', vue],
    ],
});

test('plugin-vue: convert-transition-classes: report: enter', (t) => {
    t.report('enter', 'Use ".v-enter-from" instead of ".v-enter"');
    t.end();
});

test('plugin-vue: convert-transition-classes: transform: enter', (t) => {
    t.transform('enter');
    t.end();
});

test('plugin-vue: convert-transition-classes: transform: leave', (t) => {
    t.transform('leave');
    t.end();
});

test('plugin-vue: convert-transition-classes: no transform: active', (t) => {
    t.noTransform('active');
    t.end();
});

test('plugin-vue: convert-transition-classes: no transform: named', (t) => {
    t.noTransform('named');
    t.end();
});
