import {RuleTester} from 'eslint';
import tsParser from '@typescript-eslint/parser';
import {createPlugin} from '@putout/eslint/create-plugin';
import * as _rule from './index.js';

const rule = createPlugin(_rule);

const ruleTester = new RuleTester({
    languageOptions: {
        ecmaVersion: 2026,
    },
});

ruleTester.run('destructuring-as-function-argument', rule, {
    valid: [`function set({user, password}) {}`],
    
    invalid: [{
        code: `
            function hello({
                user,
                password,
            }) {};
            `,
        output: `
            function hello({user, password}) {};
            `,
        errors: [{
            message: 'Keep curly braces on one line when you use destructuring as function argument',
        }],
    }, {
        code: `
            const hello = ({
                user,
                password,
            }) => {};
            `,
        output: `
            const hello = ({user, password}) => {};
            `,
        errors: [{
            message: 'Keep curly braces on one line when you use destructuring as function argument',
        }],
    }, {
        code: `
            const hello = function({
                user,
            }) {};
            `,
        output: `
            const hello = function({user}) {};
            `,
        errors: [{
            message: 'Keep curly braces on one line when you use destructuring as function argument',
        }],
    }],
});

const tsRuleTester = new RuleTester({
    languageOptions: {
        parser: tsParser,
    },
});

tsRuleTester.run('destructuring-as-function-argument: typescript', rule, {
    valid: [
        `const fail = ({message}: {
            message?: string;
        }) => {};`,
    ],
    invalid: [{
        code: `
            const fail = ({
                message,
            }: {
                message?: string;
            }) => {};
            `,
        output: `
            const fail = ({message}: {
                message?: string;
            }) => {};
            `,
        errors: [{
            message: 'Keep curly braces on one line when you use destructuring as function argument',
        }],
    }],
});
