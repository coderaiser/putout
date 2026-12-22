import {createTest} from '@putout/test';
import * as vue from '../index.js';

const test = createTest(import.meta.url, {
    plugins: [
        ['vue', vue],
    ],
});

test('plugin-vue: rename-scoped-slots: report: scoped-slots', (t) => {
    t.report('scoped-slots', 'Use "this.$slots" instead of "this.$scopedSlots"');
    t.end();
});

test('plugin-vue: rename-scoped-slots: transform: scoped-slots', (t) => {
    t.transform('scoped-slots');
    t.end();
});

test('plugin-vue: rename-scoped-slots: no transform: slots', (t) => {
    t.noTransform('slots');
    t.end();
});
