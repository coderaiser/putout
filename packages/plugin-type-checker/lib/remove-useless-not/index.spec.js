import {createTest} from '@putout/test';
import * as plugin from './index.js';

const test = createTest(import.meta.url, {
    plugins: [
        ['remove-useless-not', plugin],
    ],
});

test('printer: remove-useless-not: report', (t) => {
    t.report('remove-useless-not', `Avoid useless '!': '-: -> !+' -> '-: -> -'`);
    t.end();
});

test('printer: remove-useless-not: transform', (t) => {
    t.transform('remove-useless-not');
    t.end();
});
