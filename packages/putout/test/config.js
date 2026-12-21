import test from 'supertape';
import putoutConfig from '../putout.json' with {
    type: 'json',
};

const {keys} = Object;

test('putout: config: ignore: .yarn', (t) => {
    const {ignore} = putoutConfig;
    const result = ignore.includes('**/.yarn');
    
    t.ok(result);
    t.end();
});

test('putout: config: ignore: .pnp.*', (t) => {
    const {ignore} = putoutConfig;
    const result = ignore.includes('**/.pnp.*');
    
    t.ok(result);
    t.end();
});

test('putout: config: match: typescript', (t) => {
    const {match} = putoutConfig;
    const result = keys(match).includes('*.{ts,tsx,mts,cts,md{ts},md{tsx}}');
    
    t.ok(result);
    t.end();
});

test('putout: config: match: strict mode: disable', (t) => {
    const {match} = putoutConfig;
    const result = keys(match).includes('*.{mjs,ts,tsx,mts}');
    
    t.ok(result);
    t.end();
});

test('putout: config: match: svelte', (t) => {
    const {match} = putoutConfig;
    const result = match['*.svelte'];
    
    const expected = {
        'variables/remove-unused': 'off',
    };
    
    t.deepEqual(result, expected);
    t.end();
});

test('putout: config: match: vue', (t) => {
    const {match} = putoutConfig;
    const result = match['*.vue'];
    
    const expected = {
        'variables/remove-unused': 'off',
    };
    
    t.deepEqual(result, expected);
    t.end();
});

test('putout: config: match: create-react-app: setupTests', (t) => {
    const {match} = putoutConfig;
    const result = match['setupTests.*'];
    
    const expected = {
        'esm/remove-empty-import': 'off',
    };
    
    t.deepEqual(result, expected);
    t.end();
});

test('putout: config: ignore: .idea', (t) => {
    const {ignore} = putoutConfig;
    const is = ignore.includes('**/.idea');
    
    t.ok(is);
    t.end();
});

test('putout: config: eslint', (t) => {
    const {match} = putoutConfig;
    const is = match['.eslintrc{*,.json}'];
    
    t.ok(is);
    t.end();
});

test('putout: config: eslint: FlatConfig', (t) => {
    const {match} = putoutConfig;
    const result = match['eslint.config.*'];
    
    const expected = {
        'eslint': 'on',
        'putout/convert-match-to-function': 'off',
    };
    
    t.deepEqual(result, expected);
    t.end();
});

test('putout: config: markdown', (t) => {
    const {match} = putoutConfig;
    const result = match['*.md'];
    
    const expected = {
        'markdown': 'on',
        'apply-arrow': 'off',
        'assignment/convert-to-declaration': 'off',
        'conditions/apply-consistent-blocks': 'off',
        'conditions/convert-comparison-to-boolean': 'off',
        'conditions/remove-constant': 'off',
        'conditions/evaluate': 'off',
        'maybe': 'off',
        'convert-quotes-to-backticks': 'off',
        'remove-unused-expressions': 'off',
        'labels/remove-unused': 'off',
        'variables/remove-unused': 'off',
        'variables/apply-declarations-order': 'off',
        'remove-useless-escape': 'off',
        'remove-useless-push': 'off',
        'return/remove-useless': 'off',
        'remove-empty': 'off',
        'for-of/remove-unused-variables': 'off',
        'for-of/remove-useless': 'off',
        'putout/apply-namespace-specifier': 'off',
        'remove-console': 'off',
        'remove-unreachable-code': 'off',
        'declare': 'off',
        'nodejs/declare': 'off',
        'nodejs/declare-timers': 'off',
        'typescript/remove-unused-types': 'off',
        'esm/remove-useless-export-specifiers': 'off',
        'destructuring/remove-useless-variables': 'off',
        'variables/remove-useless': 'off',
    };
    
    t.deepEqual(result, expected);
    t.end();
});

test('putout: config: filesystem', (t) => {
    const {match} = putoutConfig;
    const result = match['.filesystem.json'];
    
    const expected = {
        'coverage/remove-files': 'on',
        'filesystem/remove-files': 'on',
        'esm/resolve-imported-file': 'on',
        'esm/shorten-imported-file': 'on',
        'madrun/rename-file': 'on',
        'markdown/apply-ts-codeblock-in-file': 'on',
        'nodejs/cjs-file': 'on',
        'nodejs/mjs-file': 'on',
        'nodejs/rename-file-cjs-to-js': 'on',
        'nodejs/rename-file-mjs-to-js': 'on',
        'nodejs/apply-privately-required-file': 'on',
        'package-json/find-file': 'on',
        'package-json/remove-exports-with-missing-files': 'on',
        'typescript/find-file': 'on',
        'typescript/cts-file': 'on',
        'typescript/mts-file': 'on',
        'typescript/rename-file-cts-to-ts': 'on',
        'typescript/rename-file-mts-to-ts': 'on',
        'putout-config/remove-empty-file': 'on',
        'esm/apply-name-to-imported-file': 'on',
        'esm/apply-namespace-to-imported-file': 'on',
        'esm/apply-privately-imported-file': 'on',
        'esm/apply-js-imported-file': 'on',
    };
    
    t.deepEqual(result, expected);
    t.end();
});

test('putout: config: .*ignore', (t) => {
    const {match} = putoutConfig;
    const result = match['.*ignore'];
    
    const expected = {
        'convert-quotes-to-backticks': 'off',
        'remove-duplicate-elements': 'on',
    };
    
    t.deepEqual(result, expected);
    t.end();
});

test('putout: config: cjs', (t) => {
    const {match} = putoutConfig;
    const result = match['*.cjs'];
    
    const expected = {
        'nodejs/convert-esm-to-commonjs': 'on',
        'nodejs/convert-meta-dirname-to-dirname': 'on',
        'nodejs/convert-url-to-dirname': 'on',
    };
    
    t.deepEqual(result, expected);
    t.end();
});

test('putout: config: cts', (t) => {
    const {match} = putoutConfig;
    const result = match['*.cts'];
    
    const expected = {
        'typescript/convert-esm-to-commonjs': 'on',
    };
    
    t.deepEqual(result, expected);
    t.end();
});

test('putout: config: mjs', (t) => {
    const {match} = putoutConfig;
    const result = match['*.mjs'];
    
    const expected = {
        'nodejs/convert-commonjs-to-esm': 'on',
        'nodejs/convert-dirname-to-meta-dirname': 'on',
    };
    
    t.deepEqual(result, expected);
    t.end();
});

test('putout: config: mts', (t) => {
    const {match} = putoutConfig;
    const result = match['*.mts'];
    
    const expected = {
        'typescript/convert-commonjs-to-esm': 'on',
    };
    
    t.deepEqual(result, expected);
    t.end();
});

test('putout: config: coverage', (t) => {
    const {match} = putoutConfig;
    const result = match['.{nyc,c8}rc.json'];
    
    const expected = {
        'coverage': 'on',
        'remove-duplicate-elements': 'on',
    };
    
    t.deepEqual(result, expected);
    t.end();
});

test('putout: config: .github/**/*.yml', (t) => {
    const {match} = putoutConfig;
    const result = match['.github/**/*.yml'];
    
    const expected = {
        'github': 'on',
        'github/set-node-versions': ['on', {
            versions: [
                '22.x',
                '24.x',
                '26.x',
                '>= 27.0.0-alpha.0 <= 27.x',
            ],
        }],
        'remove-useless-escape': 'off',
    };
    
    t.deepEqual(result, expected);
    t.end();
});

test('putout: config: .eslintrc{*,.json}', (t) => {
    const {match} = putoutConfig;
    const result = match['.eslintrc{*,.json}'];
    
    const expected = {
        'eslint': 'on',
        'eslint/convert-require-to-import': 'off',
        'eslint/apply-match-to-flat': 'off',
    };
    
    t.deepEqual(result, expected);
    t.end();
});

test('putout: config: spec', (t) => {
    const {match} = putoutConfig;
    const result = match['{test,*.spec.{js,mjs,cjs,ts}}'];
    
    const expected = {
        tape: 'on',
    };
    
    t.deepEqual(result, expected);
    t.end();
});

test('putout: config: Dockerfile', (t) => {
    const {match} = putoutConfig;
    const result = match['Dockerfile*'];
    
    const expected = {
        docker: 'on',
    };
    
    t.deepEqual(result, expected);
    t.end();
});

test('putout: config: madrun', (t) => {
    const {match} = putoutConfig;
    const result = match['.madrun.{js,cjs,mjs,ts}'];
    
    const expected = {
        madrun: 'on',
    };
    
    t.deepEqual(result, expected);
    t.end();
});

test('putout: config: {Dockerfile*,*rc,*.{json,yml,yaml,toml}}', (t) => {
    const {match} = putoutConfig;
    const result = match['{Dockerfile*,*rc,*.{json,yml,yaml,toml}}'];
    
    const expected = {
        'convert-quotes-to-backticks': 'off',
        'remove-useless-escape': 'off',
        'math/apply-numeric-separators': 'off',
    };
    
    t.deepEqual(result, expected);
    t.end();
});
