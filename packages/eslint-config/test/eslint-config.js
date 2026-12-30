import {createTest} from '@putout/test/eslint';

const test = createTest(import.meta.url);

test('eslint-config: no-const-assign', async ({comparePlaces}) => {
    await comparePlaces('no-const-assign', []);
});

test('eslint-config: no-implicit-arrow-linebreak', async ({comparePlaces}) => {
    await comparePlaces('no-implicit-arrow-linebreak', []);
});

test('eslint-config: no-newline-per-chain-call', async ({comparePlaces}) => {
    await comparePlaces('no-newline-per-chain-call', []);
});

test('eslint-config: operator-linebreak', async ({process}) => {
    await process('operator-linebreak');
});

test('eslint-config: padding-export', async ({process}) => {
    await process('padding-export');
});

test('eslint-config: padding-import', async ({process}) => {
    await process('padding-import');
});

test('eslint-config: padding-function', async ({process}) => {
    await process('padding-function');
});

test('eslint-config: padding-throw', async ({process}) => {
    await process('padding-throw');
});

test('eslint-config: padding-for-of', async ({process}) => {
    await process('padding-for-of');
});

test('eslint-config: padding-if', async ({process}) => {
    await process('padding-if');
});

test('eslint-config: lines-class-members', async ({noProcess}) => {
    await noProcess('lines-class-members');
});

test('eslint-config: no-unused-private-class-members: off', async ({comparePlaces}) => {
    await comparePlaces('no-unused-private-class-members', []);
});

test('eslint-config: no-unsafe-negation: off', async ({comparePlaces}) => {
    await comparePlaces('no-unsafe-negation', []);
});

test('eslint-config: no-constant-binary-expression: off', async ({comparePlaces}) => {
    await comparePlaces('no-constant-binary-expression', []);
});

test('eslint-config: no-extra-parens', async ({comparePlaces}) => {
    await comparePlaces('no-extra-parens', []);
});

test('eslint-config: no-extra-parens-jsx', async ({comparePlaces}) => {
    await comparePlaces('no-extra-parens-jsx', []);
});

test('eslint-config: no-unused-labels', async ({comparePlaces}) => {
    await comparePlaces('no-unused-labels', []);
});

test('eslint-config: no-empty', async ({comparePlaces}) => {
    await comparePlaces('no-empty', []);
});

test('eslint-config: object-shorthand', async ({comparePlaces}) => {
    await comparePlaces('object-shorthand', []);
});

test('eslint-config: no-prototype-builtins', async ({comparePlaces}) => {
    await comparePlaces('no-prototype-builtins', []);
});

test('eslint-config: indent', async ({comparePlaces}) => {
    await comparePlaces('indent', [{
        message: 'Expected indentation of 4 spaces but found 10.',
        position: {
            column: 1,
            line: 2,
        },
        rule: '@stylistic/indent (eslint)',
    }]);
});

test('eslint-config: indent-declare-function', async ({comparePlaces}) => {
    await comparePlaces('indent-declare-function', []);
});

test('eslint-config: indent-method-signature', async ({comparePlaces}) => {
    await comparePlaces('indent-method-signature', []);
});

test('eslint-config: indent-function-type', async ({comparePlaces}) => {
    await comparePlaces('indent-function-type', []);
});

test('eslint-config: indent-conditional-type', async ({comparePlaces}) => {
    await comparePlaces('indent-conditional-type', []);
});

test('eslint-config: indent-interface-type-parameters', async ({comparePlaces}) => {
    await comparePlaces('indent-interface-type-parameters', []);
});

test('eslint-config: indent-constructor-type', async ({comparePlaces}) => {
    await comparePlaces('indent-constructor-type', []);
});

test('eslint-config: indent-call-signature', async ({comparePlaces}) => {
    await comparePlaces('indent-call-signature', []);
});

test('eslint-config: indent-construct-signature', async ({comparePlaces}) => {
    await comparePlaces('indent-construct-signature', []);
});

test('eslint-config: indent-empty-body-method', async ({comparePlaces}) => {
    await comparePlaces('indent-empty-body-method', []);
});

test('eslint-config: indent-switch', async ({comparePlaces}) => {
    await comparePlaces('indent-switch', []);
});

test('eslint-config: no-delete-var', async ({comparePlaces}) => {
    await comparePlaces('no-delete-var', [], {
        rules: {
            'no-var': 'off',
        },
        languageOptions: {
            ecmaVersion: 3,
            sourceType: 'script',
            parserOptions: {
                requireConfigFile: 'false',
                babelOptions: {
                    babelrc: false,
                    configFile: false,
                    sourceType: 'script',
                },
            },
        },
    });
});

test('eslint-config: space-before-function-paren', async ({process}) => {
    await process('space-before-function-paren');
});

test('eslint-config: using', async ({comparePlaces}) => {
    await comparePlaces('using', []);
});

test('eslint-config: keyword-spacing', async ({process}) => {
    await process('keyword-spacing');
});

test('eslint-config: dot-notation', async ({comparePlaces}) => {
    await comparePlaces('dot-notation', []);
});

test('eslint-config: no-debugger', async ({comparePlaces}) => {
    await comparePlaces('no-debugger', []);
});

test('eslint-config: no-unused-vars', async ({comparePlaces}) => {
    await comparePlaces('no-unused-vars', []);
});

test('eslint-config: no-unassigned-vars', async ({comparePlaces}) => {
    await comparePlaces('no-unassigned-vars', []);
});

test('eslint-config: no-useless-assignment', async ({comparePlaces}) => {
    await comparePlaces('no-useless-assignment', []);
});

test('eslint-config: no-dupe-keys', async ({comparePlaces}) => {
    await comparePlaces('no-dupe-keys', []);
});

test('eslint-config: use-isnan', async ({comparePlaces}) => {
    await comparePlaces('use-isnan', []);
});

test('eslint-config: no-useless-computed-key', async ({comparePlaces}) => {
    await comparePlaces('no-useless-computed-key', []);
});

test('eslint-config: no-dupe-args', async ({comparePlaces}) => {
    await comparePlaces('no-dupe-args', [{
        position: {
            column: 20,
            line: 1,
        },
        message: 'Parsing error: Argument name clash',
        rule: 'parser (eslint)',
    }]);
});

test('eslint-config: no-preserve-caught-error', async ({comparePlaces}) => {
    await comparePlaces('no-preserve-caught-error', []);
});

test('eslint-config: quote-props: consistent-as-needed', async ({process}) => {
    await process('quote-props');
});

test('eslint-config: global-return: js: parser still rejects return in module', async ({comparePlaces}) => {
    await comparePlaces('global-return', [{
        position: {
            column: 1,
            line: 1,
        },
        message: `Parsing error: 'return' outside of function`,
        rule: 'parser (eslint)',
    }]);
});

test('eslint-config: global-return: global-return-ts', async ({comparePlaces}) => {
    await comparePlaces('global-return-ts', []);
});

test('eslint-config: operator-linebreak-type-alias', async ({comparePlaces}) => {
    await comparePlaces('operator-linebreak-type-alias', []);
});

test('eslint-config: no-loop-test', async ({comparePlaces}) => {
    await comparePlaces('no-loop-test', [{
        message: 'Write each test separately instead of calling test() in a loop',
        position: {
            column: 5,
            line: 6,
        },
        rule: 'no-restricted-syntax (eslint)',
    }]);
});

test('eslint-config: loop-inside-test', async ({comparePlaces}) => {
    await comparePlaces('loop-inside-test', [{
        message: 'Write each assertion separately instead of using a loop in test()',
        position: {
            column: 5,
            line: 6,
        },
        rule: 'no-restricted-syntax (eslint)',
    }]);
});

test('eslint-config: loop-inside-plugin', async ({comparePlaces}) => {
    await comparePlaces('loop-inside-plugin', []);
});

test('eslint-config: object-curly-spacing', async ({process}) => {
    await process('object-curly-spacing');
});

test('eslint-config: object-curly-spacing: object-curly-spacing-ts', async ({comparePlaces}) => {
    await comparePlaces('object-curly-spacing-ts', [{
        message: `There should be no space after '{'.`,
        rule: '@stylistic/object-curly-spacing (eslint)',
        position: {
            line: 1,
            column: 16,
        },
    }]);
});
