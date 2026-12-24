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

ruleTester.run('add-newline-before-function-call', rule, {
    valid: [
        montag`
            fn();
            fn();
            fn();
        `,
        montag`
            const a = 5;
            const b = 6;
            
            fn(a, b);
    `,
        montag`
            test('hello: world', (t) => {
                const a = 5;
                twoStatements();
            });
        `,
        montag`
            test('hello: world', (t) => {
                oneStatement();
            });
        `,
        montag`
            test('hello: world', (t) => {
                const a = 5;
                const b = 4;
                
                newlineBeforeCall();
            });
        `,
        montag`
            test('hello: world', (t) => {
                const a = 5;
                
                const b = 4;
                newlineBeforeVar(b);
            });
        `,
        montag`
            {
                const a = 5;
                const fullText = getText(node, 10).replace(text, '');
                
                if (/^\\n +\\n +$/.test(fullText)) 
                    fn();
            }
        `,
        montag`
            test('putout: cli: addOnce', (t) => {
                const fn = stub();
                const {_addOnce} = reRequire('.');
                const emitter = new EventEmitter();
                
                _addOnce(emitter, 'hello', fn);
                _addOnce(emitter, 'hello', fn);
                
                const result = emitter.listenerCount('hello');
                
                t.equal(result, 1);
                t.end();
            });
        `,
        montag`
            test('hello: world', (t) => {
                const a = 5;
                const b = 4;
                // hello world
                newlineBeforeVar(b);
            });
        `,
        '{\n    const a = 5;\n    const b = 4;\n\n    hello();}',
        '{\n    const a = 5;\n\n    const b = 4;\n    hello();}',
        montag`
        {
            let fileList = [];
            let allPlaces = [];
            let merge = null;
            
            ({fileList, merge, isProcessed, processedSource, processedPlaces} = await getFiles({
                name,
                fix,
                rawSource,
                processorRunners,
            }));
            
            ({processedSource, allPlaces} = await iterate({
            }));
        }
        `,
    ],
    
    invalid: [{
        code: montag`
            {
                const a = 5;
                const b = 4;
                hello();
            }
        `,
        output: montag`
            {
                const a = 5;
                const b = 4;
                
                hello();
            }
        `,
        errors: [{
            message: 'Add newline before expression',
        }],
    }, {
        code: montag`
            test('hello: world', (t) => {
                const a = 5;
                const b = 4;
                hello();
            });
        `,
        output: montag`
            test('hello: world', (t) => {
                const a = 5;
                const b = 4;
                
                hello();
            });
        `,
        
        errors: [{
            message: 'Add newline before expression',
        }],
    }, {
        code: montag`
            test('hello: world', (t) => {
                if (m) {
                    const a = 5;
                    const b = 4;
                    hello();
                }
            });
        `,
        output: montag`
            test('hello: world', (t) => {
                if (m) {
                    const a = 5;
                    const b = 4;
                    
                    hello();
                }
            });
        `,
        errors: [{
            message: 'Add newline before expression',
        }],
    }, {
        code: readFixture('assignment'),
        output: readFixture('assignment-fix'),
        errors: [{
            message: 'Add newline before expression',
        }],
    }, {
        code: readFixture('before-newline'),
        output: readFixture('before-newline-fix'),
        errors: [{
            message: 'Add newline before expression',
        }],
    }, {
        code: readFixture('top-level'),
        output: readFixture('top-level-fix'),
        errors: [{
            message: 'Add newline before expression',
        }],
    }],
});
