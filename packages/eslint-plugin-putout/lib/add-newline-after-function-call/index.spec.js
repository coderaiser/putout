import {RuleTester} from 'eslint';
import {montag} from 'montag';
import {createPlugin} from '@putout/eslint/create-plugin';
import * as _rule from './index.js';

const rule = createPlugin(_rule);

const ruleTester = new RuleTester({
    languageOptions: {
        ecmaVersion: 2026,
        sourceType: 'module',
    },
});

ruleTester.run('add-newline-after-function-call', rule, {
    valid: [
        montag`
            test('hello: world', (t) => {
                twoStatements();
                const a = 5;
            });
        `,
        montag`
            test('hello: world', (t) => {
                oneStatement();
            });
        `,
        montag`
            test('hello: world', (t) => {
                newlineAfterCall();
                
                const a = 5;
                const b = 4;
            });
        `,
        montag`
            test('hello: world', (t) => {
                newlineAfterCall();
                ;
                const a = 5;
                const b = 4;
            });
        `,
        montag`
            test('hello: world', (t) => {
                newlineAfterCall();
                // returns
                [];
                
                const a = 5;
            });
        `,
        montag`
            test('before return', (t) => {
                if (a.test(b)) {
                    const a = 5;
                    beforeReturn();
                    return;
                }
            });
        `,
        montag`
            {
                mockRequire('./ruler-processor', rulerProcessor);
                const cli = reRequire('.');
                
                await tryToCatch(runCli);
            }
        `,
        montag`
            test('hello: world', (t) => {
                fn1(b);
                fn2(b);
                fn3(b);
            });
        `,
        '{\n    hello();\n\n    const a = 5;\n    const b = 4;\n\n}',
    ],
    
    invalid: [{
        code: montag`
            {
                const a = 1;
                fn();
                const b = {c};
            }
        `,
        output: montag`
            {
                const a = 1;
                fn();
                ;
                const b = {c};
            }
        `,
        errors: [{
            message: 'Add newline after function call',
        }],
    }, {
        code: montag`
            test('hello: world', (t) => {
                hello();
                const a = 5;
                const b = 4;
            });
        `,
        output: montag`
            test('hello: world', (t) => {
                hello();
                ;
                const a = 5;
                const b = 4;
            });
        `,
        
        errors: [{
            message: 'Add newline after function call',
        }],
    }, {
        code: montag`
            test('hello: world', (t) => {
                if (m) {
                    hello();
                    const a = 5;
                    const b = 4;
                }
            });
        `,
        output: montag`
            test('hello: world', (t) => {
                if (m) {
                    hello();
                    ;
                    const a = 5;
                    const b = 4;
                }
            });
        `,
        errors: [{
            message: 'Add newline after function call',
        }],
    }, {
        code: montag`
            test('hello: world', (t) => {
                hello();
                const a = {
                    hello: world,
                };
                
                return;
            });
        `,
        output: montag`
            test('hello: world', (t) => {
                hello();
                ;
                const a = {
                    hello: world,
                };
                
                return;
            });
        `,
        errors: [{
            message: 'Add newline after function call',
        }],
    }, {
        code: montag`
            test('hello: world', (t) => {
                hello();
                const a = [
                    "world",
                ];
                
                return;
            });
        `,
        output: montag`
            test('hello: world', (t) => {
                hello();
                ;
                const a = [
                    "world",
                ];
                
                return;
            });
        `,
        errors: [{
            message: 'Add newline after function call',
        }],
    }],
});
