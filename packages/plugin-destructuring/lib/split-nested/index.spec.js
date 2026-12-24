import {createTest} from '@putout/test';
import * as splitDestructuring from './index.js';

const test = createTest(import.meta.url, {
    plugins: [
        ['split-destructuring', splitDestructuring],
    ],
});

test('plugin-destructuring: split-nested: report: destr', (t) => {
    t.report('destr', 'Avoid nested destructuring');
    t.end();
});

test('plugin-destructuring: split-nested: transform: destr', (t) => {
    t.transform('destr');
    t.end();
});

test('plugin-destructuring: split-nested: transform: fn', (t) => {
    t.transform('fn');
    t.end();
});

test('plugin-destructuring: split-nested: transform: rename', (t) => {
    t.transform('rename');
    t.end();
});

test('plugin-destructuring: split-nested: transform: default', (t) => {
    t.transform('default');
    t.end();
});

test('plugin-destructuring: split-nested: transform: rename-assign', (t) => {
    t.transform('rename-assign');
    t.end();
});

test('plugin-destructuring: split-nested: no transform: couple', (t) => {
    t.noTransform('couple');
    t.end();
});

test('plugin-destructuring: split-nested: no transform: declared', (t) => {
    t.noTransform('declared');
    t.end();
});

test('plugin-destructuring: split-nested: no transform: computed', (t) => {
    t.noTransform('computed');
    t.end();
});

test('plugin-destructuring: split-nested: transform: nested-default', (t) => {
    t.transform('nested-default');
    t.end();
});

test('plugin-destructuring: split-nested: no transform: default-declared', (t) => {
    t.noTransform('default-declared');
    t.end();
});

test('plugin-destructuring: split-nested: no transform: default-used', (t) => {
    t.noTransform('default-used');
    t.end();
});

test('plugin-destructuring: split-nested: no transform: default-export', (t) => {
    t.noTransform('default-export');
    t.end();
});

test('plugin-destructuring: split-nested: transform: nested-default-rest', (t) => {
    t.transform('nested-default-rest');
    t.end();
});

test('plugin-destructuring: split-nested: no transform: default-computed', (t) => {
    t.noTransform('default-computed');
    t.end();
});

test('plugin-destructuring: split-nested: no transform: default-object', (t) => {
    t.noTransform('default-object');
    t.end();
});
