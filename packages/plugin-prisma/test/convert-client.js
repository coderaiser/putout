import {createTest} from '@putout/test';
import * as prisma from '../lib/index.js';

const test = createTest(import.meta.url, {
    plugins: [
        ['prisma', prisma],
    ],
});

test('plugin-prisma: convert-client: report: client', (t) => {
    t.report('client', `Use 'postgres()' instead of 'new PrismaClient()'`);
    t.end();
});

test('plugin-prisma: convert-client: transform: client', (t) => {
    t.transform('client');
    t.end();
});

test('plugin-prisma: convert-client: no report: client-options', (t) => {
    t.noReport('client-options');
    t.end();
});

test('plugin-prisma: convert-client: no report: client-unused', (t) => {
    t.noReport('client-unused');
    t.end();
});

test('plugin-prisma: convert-client: no report: client-type', (t) => {
    t.noReport('client-type');
    t.end();
});

test('plugin-prisma: convert-client: no report: client-default', (t) => {
    t.noReport('client-default');
    t.end();
});

test('plugin-prisma: convert-client: no report: client-reference', (t) => {
    t.noReport('client-reference');
    t.end();
});

test('plugin-prisma: convert-client: no report: client-argument', (t) => {
    t.noReport('client-argument');
    t.end();
});

test('plugin-prisma: convert-client: no report: client-specifiers', (t) => {
    t.noReport('client-specifiers');
    t.end();
});

test('plugin-prisma: convert-client: no report: client-call', (t) => {
    t.noReport('client-call');
    t.end();
});
