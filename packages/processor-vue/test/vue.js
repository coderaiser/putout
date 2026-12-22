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

const testFix = createTest(import.meta.url, {
    extension: 'vue',
    processors: ['vue'],
    fix: true,
});

testFix('putout: processor: vue: style: fix: keeps unfixable places', async ({comparePlaces}) => {
    await comparePlaces('style-unfixable', [{
        message: 'Unknown value "wrong" for property "color"',
        position: {
            column: 12,
            line: 5,
        },
        rule: 'declaration-property-value-no-unknown (stylelint)',
    }]);
});

testFix('putout: processor: vue: style: fix: syntax error', async ({comparePlaces}) => {
    await comparePlaces('style-broken', [{
        message: 'Unclosed block',
        position: {
            column: 1,
            line: 4,
        },
        rule: 'CssSyntaxError (stylelint)',
    }]);
});

test('putout: processor: vue: style: style-vue-syntax', async ({comparePlaces}) => {
    await comparePlaces('style-vue-syntax', []);
});

testPlaces('putout: processor: vue: compiler error', async ({comparePlaces}) => {
    await comparePlaces('duplicate-script-setup', [{
        message: 'Single file component can contain only one <script setup> element',
        position: {
            column: 1,
            line: 4,
        },
        rule: 'parser (vue)',
    }]);
});

test('putout: processor: vue: compiler error: no fix', async ({noProcess}) => {
    await noProcess('duplicate-script-setup', ['remove-debugger']);
});

testPlaces('putout: processor: vue: compiler error: no location', async ({comparePlaces}) => {
    await comparePlaces('script-setup-src', [{
        message: '<script setup> cannot use the "src" attribute because its syntax will be ambiguous outside of the component.',
        position: {
            column: 1,
            line: 1,
        },
        rule: 'parser (vue)',
    }]);
});

const testPlugin = createTest(import.meta.url, {
    extension: 'vue',
    processors: ['vue'],
    plugins: ['vue'],
});

testPlugin('putout: processor: vue: plugin-vue: style', async ({process}) => {
    await process('v-deep');
});

testPlugin('putout: processor: vue: plugin-vue: style: inline', async ({process}) => {
    await process('v-deep-inline');
});

testPlugin('putout: processor: vue: plugin-vue: style: css unsupported by happy-style', async ({process}) => {
    await process('css-unsupported', ['remove-debugger']);
});

testPlugin('putout: processor: vue: plugin-vue: style: css syntax error', async ({process}) => {
    await process('css-broken', ['remove-debugger']);
});

testPlugin('putout: processor: vue: plugin-vue: style: compiler error', async ({noProcess}) => {
    await noProcess('v-deep-compiler-error');
});

testPlugin('putout: processor: vue: plugin-vue: style: untouched when script fixed', async ({process}) => {
    await process('script-keeps-style', ['remove-debugger']);
});
