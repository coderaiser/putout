import {createTest} from '@putout/test';
import * as plugin from './index.js';

const test = createTest(import.meta.url, {
    plugins: [
        ['remove-trailing-spaces', plugin],
    ],
});

test('printer: remove-trailing-spaces: report', (t) => {
    t.report('remove-trailing-spaces', `Avoid trailing spaces: '-: parentPath -> ' -> '-: parentPath ->'`);
    t.end();
});

test('printer: remove-trailing-spaces: transform', (t) => {
    t.transform('remove-trailing-spaces');
    t.end();
});
