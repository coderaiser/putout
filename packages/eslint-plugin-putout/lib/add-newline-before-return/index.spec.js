import {join} from 'node:path';
import {readFileSync} from 'node:fs';
import {RuleTester} from 'eslint';
import {montag} from 'montag';
import {createPlugin} from '@putout/eslint/create-plugin';
import * as _rule from './index.js';

const __dirname = import.meta.dirname;
const rule = createPlugin(_rule);

const ruleTester = new RuleTester({
    languageOptions: {
        ecmaVersion: 2026,
        sourceType: 'module',
    },
});

const readFixture = (a) => readFileSync(join(__dirname, 'fixture', `${a}.js`), 'utf8');

ruleTester.run('add-newline-before-return', rule, {
    valid: [
        montag`
            function parseIdentNode() {
                return parseIdentNode();
                const node = this.startNode();
                
                return node;
            }
        `,
        montag`
            test('hello: world', (t) => {
                const a = 5;
                return;
            });
        `,
        montag`
            test('hello: world', (t) => {
                return;
            });
        `,
        montag`
            test('hello: world', (t) => {
                const a = 5;
                const b = 4;
                
                return a + b;
            });
        `,
        montag`
            test('hello: world', (t) => {
                const a = 5;
                const b = 4;
                // hello world
                return a + b;
            });
        `,
        montag`
            test('hello: world', (t) => {
                const a = 5;
                const x = 6;
                
                fn();
                
                const b = 4;
                return a + b;
            });
        `,
        montag`
            function x() {
                const a = 5;
                const b = 6;
                
                if (a)
                    return;
            }
        `,
    ],
    
    invalid: [{
        code: montag`
            function f() {
                const a = 5;
                const b = 6;
                return a + b;
            }
        `,
        output: montag`
            function f() {
                const a = 5;
                const b = 6;
                
                return a + b;
            }
        `,
        errors: [{
            message: `Add newline before 'return'`,
        }],
    }, {
        code: readFixture('return'),
        output: readFixture('return-fix'),
        errors: [{
            message: `Add newline before 'return'`,
        }],
    }, {
        code: readFixture('assign'),
        output: readFixture('assign-fix'),
        errors: [{
            message: `Add newline before 'return'`,
        }],
    }],
});
