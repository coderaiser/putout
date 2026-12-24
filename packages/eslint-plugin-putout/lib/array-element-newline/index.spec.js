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

ruleTester.run('array-element-newline', rule, {
    valid: [
        montag`
            const a = [null, 'Done'];
        `,
        montag`
            const a = [1, 2, 3, 'pipe'];
        `,
        montag`
            const a = ['a', 'b', 'c', 'd'];
        `,
        montag`
            const a = ['a', 'b', 'c', 'd',,,];
        `,
        montag`
            ['a', 'b', 'c', 'd', 'e'].map();
        `,
        montag`
            const a = [{
                hello: 'world',
            }, {
                word: 'hello',
            }];
        `,
        montag`
            const a = [
                1,
                2,
                3,
                4,
            ];
        `,
        montag`
            export default {
                'wisdom': () => run(['lint:all', 'coverage']),
            }
        `,
        montag`
            export default {
                'test': () => [env, 'test:only'],
            }
        `,
        montag`
            const argv = [
                join(__dirname, 'fixture/parse-error.js'),
                '--raw',
                '--no-config',
                '--format',
                'none',
            ];
        `,
        montag`
            module.exports = {
                files: ['*.json', '*{json}'],
                rules: {
                    'quotes': ['error', 'double'],
                }
            }
        `,
        montag`
            for (const ext of ['js', 'mjs', 'cjs']) {}
        `,
        montag`
             const expected = [COMPUTED, 'debugger'];
        `,
        montag`
             const expected = [true, 'hello'];
        `,
        montag`
             const expected = ['Only one assertion per test allowed, looks like you have more', 'at'];
         `,
        montag`
             const statusMatrix = stub().returns([
                 ['packages/putout/lib/cli/index.js', 1, 2, 2],
                 ['packages/putout/lib/cli/staged.js', 1, 2, 3],
             ]);
        `,
        montag`
            putout('isFn(fn, "hello"); debugger', {
                plugins: [
                    ['remove-debugger', removeDebugger],
                    ['declare', declare],
                ],
            });
        `,
    ],
    invalid: [{
        code: montag`
            function f() {
                const a = [1, 2, 3, 4, 5];
            }
        `,
        output: montag`
            function f() {
                const a = [
                    1,
                    2,
                    3,
                    4,
                    5
                ];
            }
        `,
        errors: [{
            message: 'Add newlines between array elements',
        }],
    }, {
        code: montag`
            const a = [1, 2, 3, 4, 5];
        `,
        output: montag`
            const a = [
                1,
                2,
                3,
                4,
                5
            ];
        `,
        errors: [{
            message: 'Add newlines between array elements',
        }],
    }, {
        code: montag`
            const a = ['a', 'b', 'c', 'd', 'e'];
        `,
        output: montag`
            const a = [
                'a',
                'b',
                'c',
                'd',
                'e'
            ];
        `,
        errors: [{
            message: 'Add newlines between array elements',
        }],
    }, {
        code: montag`
            const a = [a, b, c, d, e];
        `,
        output: montag`
            const a = [
                a,
                b,
                c,
                d,
                e
            ];
        `,
        errors: [{
            message: 'Add newlines between array elements',
        }],
    }, {
        code: montag`
         module.exports.include = () => ['FunctionDeclaration', 'FunctionExpression', 'ArrowFunctionExpression'];
     `,
        output: montag`
            module.exports.include = () => [
                'FunctionDeclaration',
                'FunctionExpression',
                'ArrowFunctionExpression'
            ];
        `,
        errors: [{
            message: 'Add newlines between array elements',
        }],
    }, {
        code: montag`
            const a = {
                "plugins": ["n", "putout"]
            };
     `,
        output: montag`
            const a = {
                "plugins": [
                    "n",
                    "putout"
                ]
            };
        `,
        errors: [{
            message: 'Add newlines between array elements',
        }],
    }],
});
