import {createTest} from '@putout/test';
import * as pyproject from '../lib/index.js';

const transformState = ([state]) => state;

const test = createTest(import.meta.url, {
    plugins: [
        ['pyproject', pyproject],
    ],
});

test('plugin-pyproject: rules are off by default', (t) => {
    const result = Object
        .values(pyproject.rules)
        .map(transformState);
    
    const expected = [
        'off',
        'off',
        'off',
        'off',
        'off',
    ];
    
    t.deepEqual(result, expected);
    t.end();
});
