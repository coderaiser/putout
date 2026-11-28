import {createTest} from '@putout/test';
import * as plugin from './index.js';

const test = createTest(import.meta.url, {
    plugins: [
        ['add-missing-spaces', plugin],
    ],
});

test('printer: add-missing-spaces: report', (t) => {
    t.report('add-missing-spaces', `Add missing spaces: '-:->!' -> '-: -> !'`);
    t.end();
});

test('printer: add-missing-spaces: transform', (t) => {
    t.transform('add-missing-spaces');
    t.end();
});

test('printer: add-missing-spaces: no report: colon-last', (t) => {
    t.noReport('colon-last');
    t.end();
});
