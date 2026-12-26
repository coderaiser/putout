import {createTest} from '@putout/test';
import * as removeUselessConstructor from '../lib/remove-useless-constructor.js';

const test = createTest(import.meta.url, {
    plugins: [
        ['remove-useless-constructor', removeUselessConstructor],
    ],
});

test('plugin-remove-useless-constructor: report: constructor', (t) => {
    t.report('constructor', 'Avoid useless constructor');
    t.end();
});

test('plugin-remove-useless-constructor: transform: constructor', (t) => {
    t.transform('constructor');
    t.end();
});

test('plugin-remove-useless-constructor: no report: not-constructor', (t) => {
    t.noReport('not-constructor');
    t.end();
});

test('plugin-remove-useless-constructor: no report: literal', (t) => {
    t.noReport('literal');
    t.end();
});

test('plugin-remove-useless-constructor: no report: extra-argument', (t) => {
    t.noReport('extra-argument');
    t.end();
});

test('plugin-remove-useless-constructor: no report: missing-argument', (t) => {
    t.noReport('missing-argument');
    t.end();
});

test('plugin-remove-useless-constructor: no report: swapped-arguments', (t) => {
    t.noReport('swapped-arguments');
    t.end();
});

test('plugin-remove-useless-constructor: no report: default-value', (t) => {
    t.noReport('default-value');
    t.end();
});

test('plugin-remove-useless-constructor: no report: rest-as-array', (t) => {
    t.noReport('rest-as-array');
    t.end();
});

test('plugin-remove-useless-constructor: no report: other-spread', (t) => {
    t.noReport('other-spread');
    t.end();
});

test('plugin-remove-useless-constructor: no report: parameter-property', (t) => {
    t.noReport('parameter-property');
    t.end();
});

test('plugin-remove-useless-constructor: no report: access-modifier', (t) => {
    t.noReport('access-modifier');
    t.end();
});

test('plugin-remove-useless-constructor: no report: decorator', (t) => {
    t.noReport('decorator');
    t.end();
});

test('plugin-remove-useless-constructor: transform: same-arguments', (t) => {
    t.transform('same-arguments');
    t.end();
});

test('plugin-remove-useless-constructor: no report: property-with-arguments', (t) => {
    t.noReport('property-with-arguments');
    t.end();
});
