import {readFileSync} from 'node:fs';
import {join} from 'node:path';
import test from 'supertape';
import {
    transformFileSync,
    createConfigItemSync,
} from '@babel/core';
import plugin from '../lib/index.js';

const trim = (str) => str.replace(/^\s+|\s+$/, '');

const fixtureDir = new URL('fixture/example', import.meta.url).pathname;

test('babel plugin for putout: should example', (t) => {
    const actualPath = join(fixtureDir, 'actual.js');
    
    const {code} = transformFileSync(actualPath, {
        code: true,
        plugins: [
            createConfigItemSync([
                plugin, {
                    rules: {
                        'nodejs/add-missing-strict-mode': 'on',
                    },
                },
            ]),
        ],
    });
    
    const expected = readFileSync(join(fixtureDir, 'expected.js'), 'utf8');
    const result = trim(code);
    
    t.equal(result, trim(expected));
    t.end();
});
