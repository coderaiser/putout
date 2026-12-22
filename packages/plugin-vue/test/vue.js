import {createTest} from '@putout/test';
import * as vue from '../lib/index.js';

const test = createTest(import.meta.url, {
    plugins: [
        ['vue', vue],
    ],
});

test('plugin-vue: transform: convert-to-pseudo-class', (t) => {
    t.transform('convert-to-pseudo-class');
    t.end();
});
