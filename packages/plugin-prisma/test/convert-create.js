import {createTest} from '@putout/test';
import * as prisma from '../lib/index.js';

const test = createTest(import.meta.url, {
    plugins: [
        ['prisma', prisma],
    ],
});

test('plugin-prisma: convert-create: report: create', (t) => {
    t.report('create', [
        `Use 'create()' without 'data'`,
        `Use 'create()' without 'data'`,
        `Use 'create()' without 'data'`,
        `Use 'create()' without 'data'`,
    ]);
    t.end();
});

test('plugin-prisma: convert-create: transform: create', (t) => {
    t.transform('create');
    t.end();
});

test('plugin-prisma: convert-create: no report: create-skip', (t) => {
    t.noReport('create-skip');
    t.end();
});
