import {createTest} from '@putout/test';
import {montag} from 'montag';
import * as declare from './index.js';

const test = createTest(import.meta.url, {
    plugins: [
        ['nodejs/declare', declare],
    ],
});

test('putout: plugin: nodejs: declare: timers: scheduler', (t) => {
    t.transformCode('await scheduler.wait(1000)', montag`
        import {scheduler} from 'node:timers/promises';
        
        await scheduler.wait(1000);
    
    `);
    t.end();
});

test('putout: plugin: nodejs: declare: timers: setTimeout', (t) => {
    t.noTransformCode('setTimeout(() => {}, 1000);\n');
    t.end();
});
