import {createTest} from '@putout/test';
import * as vue from '../index.js';

const test = createTest(import.meta.url, {
    plugins: [
        ['vue', vue],
    ],
});

test('plugin-vue: convert-v-deep-to-deep: report', (t) => {
    t.report('convert-v-deep-to-deep', 'Use ":deep()" instead of "::v-deep"');
    t.end();
});

test('plugin-vue: convert-v-deep-to-deep: transform', (t) => {
    t.transform('convert-v-deep-to-deep');
    t.end();
});

test('plugin-vue: convert-v-deep-to-deep: transform: descendant', (t) => {
    t.transform('descendant');
    t.end();
});

test('plugin-vue: convert-v-deep-to-deep: no transform: alone', (t) => {
    t.noTransform('alone');
    t.end();
});

test('plugin-vue: convert-v-deep-to-deep: no transform: other', (t) => {
    t.noTransform('other');
    t.end();
});
