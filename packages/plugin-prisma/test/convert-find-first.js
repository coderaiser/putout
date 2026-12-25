import {createTest} from '@putout/test';
import * as prisma from '../lib/index.js';

const test = createTest(import.meta.url, {
    plugins: [
        ['prisma', prisma],
    ],
});

test('plugin-prisma: convert-find-first: report: find-first', (t) => {
    t.report('find-first', [
        `Use 'first()' instead of 'findFirst()'`,
        `Use 'first()' instead of 'findFirst()'`,
    ]);
    t.end();
});

test('plugin-prisma: convert-find-first: transform: find-first', (t) => {
    t.transform('find-first');
    t.end();
});
