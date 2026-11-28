import {createTest} from '@putout/test';
import * as plugin from './index.js';

const test = createTest(import.meta.url, {
    plugins: [
        ['add-missing-arrow', plugin],
    ],
});

test('printer: add-missing-arrow: report', (t) => {
    t.report('add-missing-arrow', `Add missing arrow: '+: !' -> '+: -> !'`);
    t.end();
});

test('printer: add-missing-arrow: transform', (t) => {
    t.transform('add-missing-arrow');
    t.end();
});

test('printer: add-missing-arrow: report: only-type', (t) => {
    t.report('only-type', `Add missing arrow: '+: ClassDeclaration' -> '+: -> ClassDeclaration'`);
    t.end();
});

test('printer: add-missing-arrow: transform: only-type', (t) => {
    t.transform('only-type');
    t.end();
});
