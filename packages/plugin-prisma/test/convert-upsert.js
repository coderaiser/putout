import {createTest} from '@putout/test';
import * as prisma from '../lib/index.js';

const test = createTest(import.meta.url, {
    plugins: [
        ['prisma', prisma],
    ],
});

test('plugin-prisma: convert-upsert: report: upsert', (t) => {
    t.report('upsert', `Use 'upsert()' with 'conflictOn' instead of 'where'`);
    t.end();
});

test('plugin-prisma: convert-upsert: transform: upsert', (t) => {
    t.transform('upsert');
    t.end();
});

test('plugin-prisma: convert-upsert: no report: upsert-skip', (t) => {
    t.noReport('upsert-skip');
    t.end();
});
