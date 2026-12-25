import {createTest} from '@putout/test';
import * as prisma from '../lib/index.js';

const test = createTest(import.meta.url, {
    plugins: [
        ['prisma', prisma],
    ],
});

test('plugin-prisma: convert-update: report: update', (t) => {
    t.report('update', [
        `Use 'where().updateFirst()' instead of 'update()'`,
        `Use 'where().updateFirst()' instead of 'update()'`,
    ]);
    t.end();
});

test('plugin-prisma: convert-update: transform: update', (t) => {
    t.transform('update');
    t.end();
});

test('plugin-prisma: convert-update: no report: update-skip', (t) => {
    t.noReport('update-skip');
    t.end();
});
