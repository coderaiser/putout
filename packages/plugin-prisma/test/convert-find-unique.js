import {createTest} from '@putout/test';
import * as prisma from '../lib/index.js';

const test = createTest(import.meta.url, {
    plugins: [
        ['prisma', prisma],
    ],
});

test('plugin-prisma: convert-find-unique: report: find-unique', (t) => {
    t.report('find-unique', [
        `Use 'where().first()' instead of 'findUnique()'`,
        `Use 'where().first()' instead of 'findUnique()'`,
    ]);
    t.end();
});

test('plugin-prisma: convert-find-unique: transform: find-unique', (t) => {
    t.transform('find-unique');
    t.end();
});

test('plugin-prisma: convert-find-unique: no report: find-unique-skip', (t) => {
    t.noReport('find-unique-skip');
    t.end();
});
