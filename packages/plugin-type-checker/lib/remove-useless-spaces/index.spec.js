import {createTest} from '@putout/test';
import * as plugin from './index.js';

const test = createTest(import.meta.url, {
    plugins: [
        ['remove-useless-spaces', plugin],
    ],
});

test('printer: remove-useless-spaces: report', (t) => {
    t.report('remove-useless-spaces', `Remove useless spaces: '- : -> !' -> '-: -> !'`);
    t.end();
});

test('printer: remove-useless-spaces: transform', (t) => {
    t.transform('remove-useless-spaces');
    t.end();
});

test('printer: remove-useless-spaces: transform: sequence', (t) => {
    t.transform('sequence');
    t.end();
});
