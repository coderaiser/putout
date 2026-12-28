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

ruleTester.run('single-property-destructuring', rule, {
    valid: [
        `const {hello} = world;`,
        `const {hello} = get({});`,
        `const {
            hello = true
        } = world;`,
        `import {x} from 'y';`,
        montag`
            const {
                ['propertyPath']: current,
            } = getProperties(parentPath, [property]);
        `,
        montag`
            import {
                helloWorld as simpleHello,
            } from './user.js';
        `,
        montag`
                const {
            //  parentPath,
                node,
            } = path;
        `,
        montag`
            const noop = () => {};
            
            const {
                c4 = {
                    init: noop,
                },
            } = options;
        `,
        montag`
            const {
                x: {
                    a,
                    ...b
                },
            } = y;
        `,
        montag`
            const {
                x: [a],
            } = y;
        `,
        montag`
            const {
                'a-b': a,
            } = y;
        `,
        montag`
            const {
                [fnName]: fn,
            } = await import(name);
        `,
    ],
    
    invalid: [{
        code: `const {\n    hello\n} = world`,
        output: 'const {hello} = world',
        errors: [{
            message: 'Keep curly braces on one line when you have one destructuring property',
        }],
    }, {
        code: `const {\n    hello: h\n} = world`,
        output: 'const {hello: h} = world',
        errors: [{
            message: 'Keep curly braces on one line when you have one destructuring property',
        }],
    }, {
        code: `const {\n    ...tap\n} = require('./tap')`,
        output: `const {...tap} = require('./tap')`,
        errors: [{
            message: 'Keep curly braces on one line when you have one destructuring property',
        }],
    }, {
        code: montag`
            import {
                x
            } from './tap'
        `,
        output: `import {x} from './tap'`,
        errors: [{
            message: 'Keep curly braces on one line when you have one destructuring property',
        }],
    }, {
        code: montag`
            import {
                x,
            } from './tap'
        `,
        output: `import {x} from './tap'`,
        errors: [{
            message: 'Keep curly braces on one line when you have one destructuring property',
        }],
    }, {
        code: montag`
            import {
                run,
            } from 'madrun';
            
            export default {
                'test': () => "tape 'lib/*.spec",
            }
        `,
        output: montag`
            import {run} from 'madrun';
            
            export default {
                'test': () => "tape 'lib/*.spec",
            }
        `,
        errors: [{
            message: 'Keep curly braces on one line when you have one destructuring property',
        }],
    }],
});
