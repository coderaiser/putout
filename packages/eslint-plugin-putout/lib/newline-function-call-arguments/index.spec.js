import {RuleTester} from 'eslint';
import {createPlugin} from '@putout/eslint/create-plugin';
import {montag} from 'montag';
import * as _rule from './index.js';

const rule = createPlugin(_rule);

const ruleTester = new RuleTester({
    languageOptions: {
        ecmaVersion: 2026,
    },
});

ruleTester.run('new-line-function-call-arguments', rule, {
    valid: [
        `
         const f = () => {
                return {
                    ...pick(a, b, c)
                }
            };
        `,
        `console.log('a', 'b', 'c');`,
        `const onConnectError = squad(
            superFn('connect_error'),
            logWrapped(isLog, importStr),
            addUrl(colorUrl),
            getDescription,
        );`,
        `
        test('should be some test', (t) => {
            t.equal();
            t.equal();
            t.equal();
            t.equal();
            t.equal();
            t.end();
        });`,
        `
    report(formatter, {
        name,
        source: input,
        places,
        index,
        count,
        length,
    });
    `,
        `
     clean([
        !isDev && {
            test: /.js$/,
            exclude: /node_modules/,
            loader: babelLoader,
        },
        isDev && {
            test: /.js$/,
            exclude: /node_modules/,
            loader: babelLoader,
            options: babelDev,
        }]);
     `,
        `
     sendIndex(p, buildIndex(config, html, {
            ...dir,
            path: format.addSlashToEnd(rootName),
            context,
            directory,
            something,
     }));
     `,
        `
         join(source, '\\n', stringify({
            //mappings: 'AAAA,CAAC,CAAC,CAAC,CAAC,EAAE,CAAC,CAAC,CAAC,CAAC,EAAE,EAAE,CAAC,CAAC,CAAC,CAAC,CAAC,CAAC,CAAC',
         }));
     `,
    ],
    
    invalid: [{
        code: montag`
            {
                const x = squad(firstArgumentName, secondArgumentName, thirdArgumentName, last);
            }
        `,
        output: montag`
            {
                const x = squad(
                    firstArgumentName,
                    secondArgumentName,
                    thirdArgumentName,
                    last
                );
            }
        `,
        errors: [{
            message: 'Add new line before and after arguments in a function call',
        }],
    }, {
        code: `
        const onConnectError = squad(superFn(connect_error),
        logWrapped(isLog, importStr),
        addUrl(colorUrl),
        getDescription);
        `,
        output: `
        const onConnectError = squad(
            superFn(connect_error),
            logWrapped(isLog,
            importStr),
            addUrl(colorUrl),
            getDescription
        );
        `,
        errors: [{
            message: 'Add new line before and after arguments in a function call',
        }],
    }],
});
