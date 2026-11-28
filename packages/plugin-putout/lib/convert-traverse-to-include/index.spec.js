import {createTest} from '@putout/test';
import * as convertTraverseToInclude from './index.js';

const test = createTest(import.meta.url, {
    plugins: [
        ['putout/convert-traverse-to-include', convertTraverseToInclude],
    ],
});

test('plugin-putout: convert-traverse-to-include: report: traverse', (t) => {
    t.report('traverse', 'Includer should be used instead of Traverser');
    t.end();
});

test('plugin-putout: convert-traverse-to-include: transform: traverse', (t) => {
    t.transform('traverse');
    t.end();
});

test('plugin-putout: convert-traverse-to-include: no transform: no-method', (t) => {
    t.noTransform('no-method');
    t.end();
});

test('plugin-putout: convert-traverse-to-include: no transform: no-properties', (t) => {
    t.noTransform('no-properties');
    t.end();
});

test('plugin-putout: convert-traverse-to-include: no transform: couple', (t) => {
    t.noTransform('couple');
    t.end();
});

test('plugin-putout: convert-traverse-to-include: report: filter', (t) => {
    t.report('filter', 'Includer should be used instead of Traverser');
    t.end();
});

test('plugin-putout: convert-traverse-to-include: transform: filter', (t) => {
    t.transform('filter');
    t.end();
});

test('plugin-putout: convert-traverse-to-include: no transform: filter-couple', (t) => {
    t.noTransform('filter-couple');
    t.end();
});

test('plugin-putout: convert-traverse-to-include: no transform: no-last-push', (t) => {
    t.noTransform('no-last-push');
    t.end();
});

test('plugin-putout: convert-traverse-to-include: no transform: no-arrow', (t) => {
    t.noTransform('no-arrow');
    t.end();
});

test('plugin-putout: convert-traverse-to-include: no transform: no-object', (t) => {
    t.noTransform('no-object');
    t.end();
});

test('plugin-putout: convert-traverse-to-include: no transform: no-object-method', (t) => {
    t.noTransform('no-object-method');
    t.end();
});

test('plugin-putout: convert-traverse-to-include: no transform: one-statement', (t) => {
    t.noTransform('one-statement');
    t.end();
});

test('plugin-putout: convert-traverse-to-include: no transform: return-value', (t) => {
    t.noTransform('return-value');
    t.end();
});

test('plugin-putout: convert-traverse-to-include: no transform: push-twice', (t) => {
    t.noTransform('push-twice');
    t.end();
});

test('plugin-putout: convert-traverse-to-include: transform: nested-function', (t) => {
    t.transform('nested-function');
    t.end();
});
