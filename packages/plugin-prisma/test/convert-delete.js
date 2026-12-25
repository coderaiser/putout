import {createTest} from '@putout/test';
import * as prisma from '../lib/index.js';

const test = createTest(import.meta.url, {
    plugins: [
        ['prisma', prisma],
    ],
});

test('plugin-prisma: convert-delete: report: delete', (t) => {
    t.report('delete', [
        `Use 'where().deleteFirst()' instead of 'delete()'`,
        `Use 'where().deleteFirst()' instead of 'delete()'`,
    ]);
    t.end();
});

test('plugin-prisma: convert-delete: transform: delete', (t) => {
    t.transform('delete');
    t.end();
});

test('plugin-prisma: convert-delete: no report: delete-skip', (t) => {
    t.noReport('delete-skip');
    t.end();
});
