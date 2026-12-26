import {createTest} from '@putout/test';
import * as convertOkToMatch from './index.js';
import * as extractResultFromAssertion from '../extract-result-from-assertion/index.js';

const test = createTest(import.meta.url, {
    plugins: [
        ['tape/convert-ok-to-match', convertOkToMatch],
    ],
});

test('plugin-tape: convert-ok-to-match: report: ok', (t) => {
    t.report('ok', `Use 't.match()' instead of 't.ok()'`);
    t.end();
});

test('plugin-tape: convert-ok-to-match: transform: ok', (t) => {
    t.transform('ok');
    t.end();
});

test('plugin-tape: convert-ok-to-match: transform: test', (t) => {
    t.transform('test');
    t.end();
});

test('plugin-tape: convert-ok-to-match: transform: message', (t) => {
    t.transform('message');
    t.end();
});

test('plugin-tape: convert-ok-to-match: transform: extract-result-from-assertion', (t) => {
    t.transform('extract-result-from-assertion', {
        'tape/extract-result-from-assertion': extractResultFromAssertion,
    });
    t.end();
});

test('plugin-tape: convert-ok-to-match: no transform: keys', (t) => {
    t.noTransform('keys');
    t.end();
});

test('plugin-tape: convert-ok-to-match: no transform: array', (t) => {
    t.noTransform('array');
    t.end();
});

test('plugin-tape: convert-ok-to-match: no transform: array-literal', (t) => {
    t.noTransform('array-literal');
    t.end();
});

test('plugin-tape: convert-ok-to-match: no transform: array-map', (t) => {
    t.noTransform('array-map');
    t.end();
});

test('plugin-tape: convert-ok-to-match: no transform: number', (t) => {
    t.noTransform('number');
    t.end();
});

test('plugin-tape: convert-ok-to-match: no transform: boolean', (t) => {
    t.noTransform('boolean');
    t.end();
});

test('plugin-tape: convert-ok-to-match: no transform: null', (t) => {
    t.noTransform('null');
    t.end();
});

test('plugin-tape: convert-ok-to-match: no transform: object', (t) => {
    t.noTransform('object');
    t.end();
});

test('plugin-tape: convert-ok-to-match: no transform: array-argument', (t) => {
    t.noTransform('array-argument');
    t.end();
});

test('plugin-tape: convert-ok-to-match: transform: call', (t) => {
    t.transform('call');
    t.end();
});
