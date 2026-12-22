import {createTest} from '@putout/test';
import * as vue from '../index.js';

const test = createTest(import.meta.url, {
    plugins: [
        ['vue', vue],
    ],
});

test('plugin-vue: convert-to-pseudo-class: report: v-deep', (t) => {
    t.report('v-deep', 'Use ":deep()" instead of "::v-deep"');
    t.end();
});

test('plugin-vue: convert-to-pseudo-class: report: v-slotted', (t) => {
    t.report('v-slotted', 'Use ":slotted()" instead of "::v-slotted"');
    t.end();
});

test('plugin-vue: convert-to-pseudo-class: report: v-global', (t) => {
    t.report('v-global', 'Use ":global()" instead of "::v-global"');
    t.end();
});

test('plugin-vue: convert-to-pseudo-class: report: arrow', (t) => {
    t.report('arrow', 'Use ":deep()" instead of ">>>"');
    t.end();
});

test('plugin-vue: convert-to-pseudo-class: report: deep-slash', (t) => {
    t.report('deep-slash', 'Use ":deep()" instead of "/deep/"');
    t.end();
});

test('plugin-vue: convert-to-pseudo-class: transform: v-deep', (t) => {
    t.transform('v-deep');
    t.end();
});

test('plugin-vue: convert-to-pseudo-class: transform: descendant', (t) => {
    t.transform('descendant');
    t.end();
});

test('plugin-vue: convert-to-pseudo-class: transform: v-slotted', (t) => {
    t.transform('v-slotted');
    t.end();
});

test('plugin-vue: convert-to-pseudo-class: transform: v-global', (t) => {
    t.transform('v-global');
    t.end();
});

test('plugin-vue: convert-to-pseudo-class: transform: arrow', (t) => {
    t.transform('arrow');
    t.end();
});

test('plugin-vue: convert-to-pseudo-class: transform: deep-slash', (t) => {
    t.transform('deep-slash');
    t.end();
});

test('plugin-vue: convert-to-pseudo-class: transform: leading', (t) => {
    t.transform('leading');
    t.end();
});

test('plugin-vue: convert-to-pseudo-class: transform: attached', (t) => {
    t.transform('attached');
    t.end();
});

test('plugin-vue: convert-to-pseudo-class: no transform: alone', (t) => {
    t.noTransform('alone');
    t.end();
});

test('plugin-vue: convert-to-pseudo-class: no transform: other', (t) => {
    t.noTransform('other');
    t.end();
});

test('plugin-vue: convert-to-pseudo-class: no transform: trailing', (t) => {
    t.noTransform('trailing');
    t.end();
});

test('plugin-vue: convert-to-pseudo-class: no transform: twice', (t) => {
    t.noTransform('twice');
    t.end();
});

test('plugin-vue: convert-to-pseudo-class: no transform: v-slotted-descendant', (t) => {
    t.noTransform('v-slotted-descendant');
    t.end();
});
