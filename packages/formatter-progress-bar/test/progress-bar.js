import process from 'node:process';
import {createTest} from '@putout/test';
import * as variables from '@putout/plugin-variables';
import progress from '../lib/progress-bar.js';

const createFreshImport = (count = 0) => (name) => import(`${name}?count=${++count}`);
const freshImport = createFreshImport();
const rmVars = variables.rules['remove-unused'];

const test = createTest(import.meta.url, {
    'remove-unused-variables': rmVars,
});

const freshImportDefault = async (name) => (await freshImport(name)).default;

test('formatter: progress bar', async ({format}) => {
    await format(progress, 'var');
});

test('formatter: progress bar: no', async ({format}) => {
    await format(progress, 'no');
});

test('formatter: progress bar: many', async ({formatMany}) => {
    await formatMany(progress, ['var', 'var']);
});

test('formatter: progress bar: minCount', async ({format}) => {
    await format(progress, 'min-count', {
        minCount: 10,
    });
});

test('formatter: progress bar: color', async ({format}) => {
    const progress = await freshImportDefault('../lib/progress-bar.js');
    
    await format(progress, 'color', {
        color: 'red',
    });
});

test('formatter: progress bar: get stream: disable progress bar', async ({notEqual}) => {
    const {PUTOUT_PROGRESS_BAR} = process.env;
    
    process.env.PUTOUT_PROGRESS_BAR = '0';
    const {_getStream} = await freshImport('../lib/progress-bar.js');
    const stream = _getStream();
    const {stderr} = process;
    
    process.env.PUTOUT_PROGRESS_BAR = PUTOUT_PROGRESS_BAR;
    
    notEqual(stream, stderr, 'should equal to stderr');
});

test('formatter: progress bar: get stream', async ({ok}) => {
    const {PUTOUT_PROGRESS_BAR} = process.env;
    delete process.env.PUTOUT_PROGRESS_BAR;
    
    const {_getStream} = await freshImport('../lib/progress-bar.js');
    const stream = _getStream();
    
    const {stderr} = process;
    
    process.env.PUTOUT_PROGRESS_BAR = PUTOUT_PROGRESS_BAR;
    
    ok(stream === stderr, 'should equal to stderr');
});

test('formatter: progress bar: fit: short name', async ({equal}) => {
    const {_fit} = await freshImport('../lib/progress-bar.js');
    const {name} = _fit('lib/a.js', {
        columns: 120,
        count: 10,
    });
    
    equal(name, 'lib/a.js');
});

test('formatter: progress bar: fit: long name', async ({equal}) => {
    const {_fit} = await freshImport('../lib/progress-bar.js');
    const {name} = _fit('packages/server/src/admin/admin.spec.ts', {
        columns: 60,
        count: 100,
    });
    
    equal(name, '…src/admin/admin.spec.ts');
});

test('formatter: progress bar: fit: narrow terminal: shorter bar', async ({equal}) => {
    const {_fit} = await freshImport('../lib/progress-bar.js');
    const {barsize} = _fit('lib/a.js', {
        columns: 60,
        count: 100,
    });
    
    equal(barsize, 10);
});

test('formatter: progress bar: fit: not a tty', async ({equal}) => {
    const {_fit} = await freshImport('../lib/progress-bar.js');
    const {name} = _fit('packages/server/src/admin/admin.spec.ts', {
        count: 100,
    });
    
    equal(name, 'packages/server/src/admin/admin.spec.ts');
});
