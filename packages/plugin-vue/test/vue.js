import {createTest} from '@putout/test';
import * as vue from '../lib/index.js';

const test = createTest(import.meta.url, {
    plugins: [
        ['vue', vue],
    ],
});

test('plugin-vue: transform: convert-v-deep-to-deep', (t) => {
    t.transform('convert-v-deep-to-deep');
    t.end();
});
