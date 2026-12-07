import {createTest} from '@putout/test';
import * as plugin from './index.js';

const test = createTest(import.meta.url, {
    plugins: [
        ['nodejs/declare-timers', plugin],
    ],
});

test('nodejs: declare-timers: report: promises', (t) => {
    t.report('promises', [
        `Declare 'setTimeout', it referenced but not defined`,
        `Declare 'setInterval', it referenced but not defined`,
    ]);
    t.end();
});

test('nodejs: declare-timers: transform: promises', (t) => {
    t.transform('promises');
    t.end();
});

test('nodejs: declare-timers: transform: callbacks', (t) => {
    t.transform('callbacks');
    t.end();
});

test('nodejs: declare-timers: no report: both', (t) => {
    t.noReport('both');
    t.end();
});

test('nodejs: declare-timers: no report: unknown', (t) => {
    t.noReport('unknown');
    t.end();
});
