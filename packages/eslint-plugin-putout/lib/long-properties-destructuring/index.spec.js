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

const message = 'Keep each property on separate lines when destructuring long properties';

ruleTester.run('long-properties-destructuring', rule, {
    valid: [
        `import cloudcmd, {
            _isDev,
            _replaceDist,
            createConfigManager,
            _getPrefix,
            _initAuth,
            _getIndexPath,
        } from './cloudcmd.js';
        `,
        `const {
            isIdentifier,
        } = world;`,
        `
        const {a} = world
        `,
        `
        const {
            ...a
        } = b
        `,
        `
        for (const {Hello, HelloWorld} of Words) {}
        `,
        `
        const {0: a, 1: b} = c;
        `,
        `
        const {a, b, c, d} = e;
        `, {
            code: montag`
                import {isCorrectPlugin, getIsCorrectPluginMessage} from './is-correct-plugin.js';
            `,
            options: [{
                maxLength: 30,
            }],
        }, `import process, {hrtime} from 'node:process';`,
    ],
    
    invalid: [{
        code: montag`
            {
                const {isValidIdentifier, a} = world;
            }
        `,
        output: montag`
            {
                const {
                    isValidIdentifier,
                    a
                } = world;
            }
        `,
        errors: [{
            message: 'Keep each property on separate lines when destructuring long properties',
        }],
    }, {
        code: `const {isValidIdentifier, a} = world;`,
        output: montag`
            const {
                isValidIdentifier,
                a
            } = world;
        `,
        errors: [{
            message,
        }],
    }, {
        code: `const {a, ...isMagicIdentifier} = b;`,
        output: montag`
            const {
                a,
                ...isMagicIdentifier
            } = b;
        `,
        errors: [{
            message,
        }],
    }, {
        code: montag`
            const {ignoreSomething, processors} = getOptions({
                rulesdir,
                noConfig,
                transform,
                plugins,
            });
        `,
        output: montag`
            const {
                ignoreSomething,
                processors
            } = getOptions({
                rulesdir,
                noConfig,
                transform,
                plugins,
            });
        `,
        errors: [{
            message,
        }],
    }, {
        code: montag`
            import {isCorrectPlugin, getIsCorrectPluginMessage} from './is-correct-plugin.js';
        `,
        output: montag`
            import {
                isCorrectPlugin,
                getIsCorrectPluginMessage
            } from './is-correct-plugin.js';
        `,
        errors: [{
            message,
        }],
    }],
});
