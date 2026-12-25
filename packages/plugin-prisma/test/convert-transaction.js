import {createTest} from '@putout/test';
import * as prisma from '../lib/index.js';

const test = createTest(import.meta.url, {
    plugins: [
        ['prisma', prisma],
    ],
});

test('plugin-prisma: convert-transaction: report: transaction', (t) => {
    t.report('transaction', [
        `Use 'create()' without 'data'`,
        `Use 'transaction()' instead of '$transaction()'`,
    ]);
    t.end();
});

test('plugin-prisma: convert-transaction: transform: transaction', (t) => {
    t.transform('transaction');
    t.end();
});

test('plugin-prisma: convert-transaction: no report: transaction-batch', (t) => {
    t.noReport('transaction-batch');
    t.end();
});

test('plugin-prisma: convert-transaction: no report: transaction-other', (t) => {
    t.noReport('transaction-other');
    t.end();
});
