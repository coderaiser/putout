import {createTest} from '@putout/test';
import * as prisma from '../lib/index.js';

const test = createTest(import.meta.url, {
    plugins: [
        ['prisma', prisma],
    ],
});

test('plugin-prisma: convert-connection: report: connection', (t) => {
    t.report('connection', [
        `Use 'connect()' and 'close()' instead of '$connect()' and '$disconnect()'`,
        `Use 'connect()' and 'close()' instead of '$connect()' and '$disconnect()'`,
    ]);
    t.end();
});

test('plugin-prisma: convert-connection: transform: connection', (t) => {
    t.transform('connection');
    t.end();
});

test('plugin-prisma: convert-connection: no report: connection-other', (t) => {
    t.noReport('connection-other');
    t.end();
});
