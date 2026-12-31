import {types, operator} from 'putout';

const {
    isIdentifier,
    isCallExpression,
} = types;

const {createTypeChecker} = operator;

export const report = () => `Success path ('+') is absent in Type Checker, all branches routes to fail ('-')`;

export const fix = () => {};

export const traverse = ({push}) => ({
    ArrayExpression(path) {
        const {parentPath} = path;
        
        if (!isCallExpression(parentPath))
            return;
        
        const {callee} = parentPath.node;
        
        if (!isIdentifier(callee, {name: 'createTypeChecker'}))
            return;
        
        const {elements} = path.node;
        const results = elements.map(getResult);
        const successes = results.filter(Boolean);
        
        if (!successes.length)
            push(path);
    },
});

const startsWithMinus = (value) => value.startsWith('-');

const isFailString = createTypeChecker([
    ['-: -> !StringLiteral'],
    ['+: value', startsWithMinus],
]);

const getResult = createTypeChecker([
    ['-', isFailString],
    ['-: elements.0', isFailString],
    ['+: -> +'],
]);
