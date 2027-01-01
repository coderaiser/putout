import {createTest} from '@putout/test';
import * as plugin from './index.js';

const test = createTest(import.meta.url, {
    plugins: [
        ['shorten-import', plugin],
    ],
});

test('type-checker: shorten-import: report', (t) => {
    t.report('shorten-import', `Use '@putout/type-checker' instead of '@putout/printer/type-checker'`);
    t.end();
});

test('type-checker: shorten-import: transform', (t) => {
    t.transform('shorten-import');
    t.end();
});
