import {createTest} from '@putout/test';
import * as vue from '../index.js';

const test = createTest(import.meta.url, {
    plugins: [
        ['vue', vue],
    ],
});

test('plugin-vue: rename-destroy-hooks: report: before-destroy', (t) => {
    t.report('before-destroy', 'Use "beforeUnmount" instead of "beforeDestroy"');
    t.end();
});

test('plugin-vue: rename-destroy-hooks: transform: before-destroy', (t) => {
    t.transform('before-destroy');
    t.end();
});

test('plugin-vue: rename-destroy-hooks: transform: destroyed', (t) => {
    t.transform('destroyed');
    t.end();
});

test('plugin-vue: rename-destroy-hooks: transform: define-component', (t) => {
    t.transform('define-component');
    t.end();
});

test('plugin-vue: rename-destroy-hooks: transform: shorthand', (t) => {
    t.transform('shorthand');
    t.end();
});

test('plugin-vue: rename-destroy-hooks: no transform: object', (t) => {
    t.noTransform('object');
    t.end();
});

test('plugin-vue: rename-destroy-hooks: no transform: call', (t) => {
    t.noTransform('call');
    t.end();
});

test('plugin-vue: rename-destroy-hooks: no transform: computed', (t) => {
    t.noTransform('computed');
    t.end();
});
