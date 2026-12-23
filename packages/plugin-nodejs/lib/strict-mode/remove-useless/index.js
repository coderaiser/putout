import {types, operator} from 'putout';

const {
    createTypeChecker,
    remove,
} = operator;

const {isProgram} = types;

export const report = () => `Avoid 'use strict' in ESM`;

export const fix = remove;

export const traverse = ({push, store}) => ({
    'await __a(__args)'({scope}) {
        if (isProgram(scope.block))
            store('is-module', true);
    },
    'await import(__a)'({scope}) {
        if (isProgram(scope.block))
            store('is-module', true);
    },
    'await import(__a, __b)'({scope}) {
        if (isProgram(scope.block))
            store('is-module', true);
    },
    'module.exports = __a': () => {
        store('is-module', false);
    },
    'ImportDeclaration|ExportNamedDeclaration|ExportDefaultDeclaration|ExportAllDeclaration'() {
        store('is-module', true);
    },
    'Program': {
        exit(path) {
            const directives = path.get('directives');
            
            if (directives.length)
                directives
                    .slice(1)
                    .filter(isStrictMode)
                    .forEach(push);
            
            if (!store('is-module'))
                return;
            
            directives
                .filter(isStrictMode)
                .forEach(push);
        },
    },
});

const isStrictMode = createTypeChecker([
    ['-: node -> -'],
    ['+: node.value.value', '=', 'use strict'],
]);
