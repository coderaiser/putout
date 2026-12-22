import {createTest} from '@putout/test';
import * as vue from '../index.js';

const test = createTest(import.meta.url, {
    plugins: [
        ['vue', vue],
    ],
});

test('plugin-vue: apply-define-async-component: report: component', (t) => {
    t.report('component', 'Use "defineAsyncComponent()" for async components');
    t.end();
});

test('plugin-vue: apply-define-async-component: transform: component', (t) => {
    t.transform('component');
    t.end();
});

test('plugin-vue: apply-define-async-component: no transform: route', (t) => {
    t.noTransform('route');
    t.end();
});

test('plugin-vue: apply-define-async-component: no transform: object', (t) => {
    t.noTransform('object');
    t.end();
});

test('plugin-vue: apply-define-async-component: no transform: other', (t) => {
    t.noTransform('other');
    t.end();
});

test('plugin-vue: apply-define-async-component: no transform: applied', (t) => {
    t.noTransform('applied');
    t.end();
});
