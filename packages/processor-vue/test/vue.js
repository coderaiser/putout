import {createTest} from '@putout/test/processor';

const test = createTest(import.meta.url, {
    extension: 'vue',
    processors: ['vue'],
});

const testPlaces = createTest(import.meta.url, {
    extension: 'vue',
    processors: ['vue'],
    plugins: ['remove-debugger'],
});

test('putout: processor: vue: script', async ({process}) => {
    await process('script', ['remove-debugger']);
});

test('putout: processor: vue: script setup: lang ts', async ({process}) => {
    await process('script-setup-ts', ['remove-debugger']);
});

test('putout: processor: vue: script and script setup', async ({process}) => {
    await process('both', ['remove-debugger']);
});

test('putout: processor: vue: inline script', async ({process}) => {
    await process('inline', ['remove-debugger']);
});

test('putout: processor: vue: empty script', async ({noProcess}) => {
    await noProcess('empty-script');
});

test('putout: processor: vue: no script', async ({noProcess}) => {
    await noProcess('no-script');
});

test('putout: processor: vue: unsupported lang', async ({noProcess}) => {
    await noProcess('unsupported-lang');
});

testPlaces('putout: processor: vue: places', async ({comparePlaces}) => {
    await comparePlaces('places', [{
        message: `Avoid 'debugger' statement`,
        position: {
            column: 0,
            line: 3,
        },
        rule: 'remove-debugger',
    }, {
        message: `Avoid 'debugger' statement`,
        position: {
            column: 0,
            line: 10,
        },
        rule: 'remove-debugger',
    }]);
});

test('putout: processor: vue: style: places', async ({comparePlaces}) => {
    await comparePlaces('style', [{
        message: 'Expected a trailing semicolon',
        position: {
            column: 14,
            line: 5,
        },
        rule: '@stylistic/declaration-block-trailing-semicolon (stylelint)',
    }]);
});

test('putout: processor: vue: style: fix', async ({process}) => {
    await process('style');
});

test('putout: processor: vue: style: style-scss', async ({comparePlaces}) => {
    await comparePlaces('style-scss', []);
});
