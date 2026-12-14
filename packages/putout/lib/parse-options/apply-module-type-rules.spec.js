import {test} from 'supertape';
import applyModuleTypeRules from './apply-module-type-rules.js';

test('putout: parse-options: apply module type rules: module', (t) => {
    const options = {};
    
    const info = {
        type: 'module',
    };
    
    applyModuleTypeRules(info, options);
    
    const expected = {
        match: {
            '*.{js,ts}': {
                'nodejs/convert-commonjs-to-esm': 'on',
                'nodejs/add-missing-strict-mode': 'off',
                'nodejs/remove-useless-strict-mode': 'on',
                'nodejs/apply-import-meta-dirname': 'on',
                'nodejs/convert-dirname-to-meta-dirname': 'on',
            },
            '.eslintrc.json': {
                'eslint': 'on',
                'eslint/convert-require-to-import': 'on',
            },
        },
    };
    
    t.deepEqual(options, expected);
    t.end();
});

test('putout: parse-options: apply module type rules: commonjs', (t) => {
    const options = {};
    
    const info = {
        type: 'commonjs',
    };
    
    applyModuleTypeRules(info, options);
    
    const expected = {
        match: {
            '*.{js,ts}': {
                'nodejs/convert-esm-to-commonjs': 'on',
                'nodejs/add-missing-strict-mode': 'on',
                'nodejs/remove-useless-strict-mode': 'off',
                'nodejs/convert-meta-dirname-to-dirname': 'on',
                'nodejs/convert-url-to-dirname': 'on',
            },
            '.eslintrc.json': {
                'eslint': 'on',
                'eslint/convert-require-to-import': 'off',
            },
        },
    };
    
    t.deepEqual(options, expected);
    t.end();
});

test('putout: parse-options: apply module type rules: no type', (t) => {
    const options = {};
    const info = {};
    
    applyModuleTypeRules(info, options);
    
    const expected = {
        match: {
            '*.{js,ts}': {
                'nodejs/convert-esm-to-commonjs': 'on',
                'nodejs/add-missing-strict-mode': 'on',
                'nodejs/remove-useless-strict-mode': 'off',
                'nodejs/convert-meta-dirname-to-dirname': 'on',
                'nodejs/convert-url-to-dirname': 'on',
            },
            '.eslintrc.json': {
                'eslint': 'on',
                'eslint/convert-require-to-import': 'off',
            },
        },
    };
    
    t.deepEqual(options, expected);
    t.end();
});

test('putout: parse-options: apply module type rules: match exists', (t) => {
    const options = {
        match: {
            '*.js': {
                'remove-unused-variables': 'off',
            },
        },
    };
    
    const info = {};
    
    applyModuleTypeRules(info, options);
    
    const expected = {
        match: {
            '*.js': {
                'remove-unused-variables': 'off',
            },
            '*.{js,ts}': {
                'nodejs/convert-esm-to-commonjs': 'on',
                'nodejs/add-missing-strict-mode': 'on',
                'nodejs/remove-useless-strict-mode': 'off',
                'nodejs/convert-meta-dirname-to-dirname': 'on',
                'nodejs/convert-url-to-dirname': 'on',
            },
            '.eslintrc.json': {
                'eslint': 'on',
                'eslint/convert-require-to-import': 'off',
            },
        },
    };
    
    t.deepEqual(options, expected);
    t.end();
});
