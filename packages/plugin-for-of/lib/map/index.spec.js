import {createTest} from '@putout/test';
import * as removeUselessMap from '@putout/plugin-remove-useless-map';
import * as plugin from './index.js';

const test = createTest(import.meta.url, {
    plugins: [
        ['for-of/map', plugin],
    ],
});

test('plugin-for-of: map: report', (t) => {
    t.report('map', `Use 'for..of' instead of 'map'`);
    t.end();
});

test('plugin-for-of: map: transform', (t) => {
    t.transform('map');
    t.end();
});

test('plugin-for-of: map: transform: not-identifier', (t) => {
    t.transform('not-identifier');
    t.end();
});

test('plugin-for-of: map: transform: member', (t) => {
    t.transform('member');
    t.end();
});

test('plugin-for-of: map: transform: remove-useless-map', (t) => {
    t.transform('remove-useless-map', {
        removeUselessMap,
    });
    t.end();
});

test('plugin-for-of: map: no transform: try', (t) => {
    t.noTransform('try');
    t.end();
});

test('plugin-for-of: map: transform: block', (t) => {
    t.transform('block');
    t.end();
});

test('plugin-for-of: map: no report: chain', (t) => {
    t.noReport('chain');
    t.end();
});

test('plugin-for-of: map: no report: re-assign', (t) => {
    t.noReport('re-assign');
    t.end();
});

test('plugin-for-of: map: transform: early-return', (t) => {
    t.transform('early-return');
    t.end();
});

test('plugin-for-of: map: transform: nested-function', (t) => {
    t.transform('nested-function');
    t.end();
});

test('plugin-for-of: map: transform: return-empty', (t) => {
    t.transform('return-empty');
    t.end();
});

test('plugin-for-of: map: transform: scope-after', (t) => {
    t.transform('scope-after');
    t.end();
});

test('plugin-for-of: map: transform: export', (t) => {
    t.transform('export');
    t.end();
});

test('plugin-for-of: map: transform: typed', (t) => {
    t.transform('typed');
    t.end();
});

test('plugin-for-of: map: transform: typed-statement', (t) => {
    t.transform('typed-statement');
    t.end();
});

test('plugin-for-of: map: transform: typed-assign', (t) => {
    t.transform('typed-assign');
    t.end();
});
