import {createTest} from '@putout/test';
import * as prisma from '../lib/index.js';

const test = createTest(import.meta.url, {
    plugins: [
        ['prisma', prisma],
    ],
});

test('plugin-prisma: convert-find-many: report: find-many', (t) => {
    t.report('find-many', `Use 'all()' instead of 'findMany()'`);
    t.end();
});

test('plugin-prisma: convert-find-many: transform: find-many', (t) => {
    t.transform('find-many');
    t.end();
});

test('plugin-prisma: convert-find-many: no report: find-many-skip', (t) => {
    t.noReport('find-many-skip');
    t.end();
});
