import {RuleTester} from 'eslint';
import {montag} from 'montag';
import {createPlugin} from '@putout/eslint/create-plugin';
import * as _rule from './index.js';

const rule = createPlugin(_rule);

const ruleTester = new RuleTester({
    languageOptions: {
        ecmaVersion: 2026,
    },
});

const message = 'Keep braces on the same line with brackets';

ruleTester.run('objects-braces-inside-array', rule, {
    valid: [
        `
        const expected = [{
            hello: 'world',
        },
        // {},
        ];
    `,
        `
        const expected = [{
            a,
        }, // },
        {
            b,
        }];
    `,
        `
        const expected = [{
            hello: 'world',
        }];
    `,
        `
        const expected = [
            [__filename], {
                ignore,
            },
        ];
    `,
    ],
    
    invalid: [{
        code: montag`
            {
                const a = [
                    {
                        b: 1,
                    }
                ];
            }
        `,
        output: montag`
            {
                const a = [{
                    b: 1,
                }];
            }
        `,
        errors: [{
            message: 'Keep braces on the same line with brackets',
        }],
    }, {
        code: montag`
            const expected = [{
                hello: 'world',
            }
        ];
        `,
        output: montag`
            const expected = [{
                hello: 'world',
            }];
        `,
        errors: [{
            message,
        }],
    }, {
        code: montag`
            const expected = [
            {
                hello: 'world',
            }, {
                hi: 'there',
            }
        ];
        `,
        output: montag`
            const expected = [{
                hello: 'world',
            }, {
                hi: 'there',
            }];
        `,
        errors: [{
            message,
        }],
    }, {
        code: montag`
        ({
            places: [        {
                rule: 'remove-unused-variables',
                message: '"hi" is defined but never used',
                position: {line: 3, column: 10},
            },
            ],
        });
        `,
        output: montag`
        ({
            places: [{
                rule: 'remove-unused-variables',
                message: '"hi" is defined but never used',
                position: {line: 3, column: 10},
            }],
        });
        `,
        errors: [{
            message,
        }],
    }, {
        code: montag`
            const expected = [
            {
                hello: 'world',
            },
            {
                hi: 'there',
            },
            {
                a: 'b',
            }
        ];
        `,
        output: montag`
            const expected = [{
                hello: 'world',
            }, {
                hi: 'there',
            }, {
                a: 'b',
            }];
        `,
        errors: [{
            message,
        }],
    }, {
        code: montag`
            const expected = [{
                hello: 'world',
            },
            {
                hi: 'there',
            }, {
                a: 'b',
            }];
        `,
        output: montag`
            const expected = [{
                hello: 'world',
            }, {
                hi: 'there',
            }, {
                a: 'b',
            }];
        `,
        errors: [{
            message,
        }],
    }, {
        code: montag`
            const fn = () => {
                const expected = [{
                    hello: 'world',
                },
                {
                    hi: 'there',
                }, {
                    a: 'b',
                }];
            };
        `,
        output: montag`
            const fn = () => {
                const expected = [{
                    hello: 'world',
                }, {
                    hi: 'there',
                }, {
                    a: 'b',
                }];
            };
        `,
        errors: [{
            message,
        }],
    }],
});
