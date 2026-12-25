import {createTest} from '@putout/test';
import * as prisma from '../lib/index.js';

const test = createTest(import.meta.url, {
    plugins: [
        ['prisma', prisma],
    ],
});

test('plugin-prisma: convert-count: report: count', (t) => {
    t.report('count', `Use 'aggregate()' instead of 'count()'`);
    t.end();
});

test('plugin-prisma: convert-count: transform: count', (t) => {
    t.transform('count');
    t.end();
});

test('plugin-prisma: convert-count: no report: count-skip', (t) => {
    t.noReport('count-skip');
    t.end();
});
