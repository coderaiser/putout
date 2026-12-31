import {types, operator} from 'putout';

const {
    arrayExpression,
    isArrayExpression,
    isMemberExpression,
    isSequenceExpression,
} = types;

const {
    replaceWithMultiple,
    createTypeChecker,
} = operator;

export const report = () => `Split tuples`;

export const fix = (path) => {
    const {object, property} = path.node;
    const elements = isSequenceExpression(property) ? property.expressions : [property];
    
    replaceWithMultiple(path, [object, arrayExpression(elements)]);
};

export const traverse = ({push}) => ({
    MemberExpression(path) {
        const {computed, object} = path.node;
        
        if (!computed || !isTypeCheckerElement(path))
            return;
        
        if (isArrayExpression(object) || isMemberExpression(object))
            push(path);
    },
});

const isTypeCheckerElement = createTypeChecker([
    ['-: parentPath -> !ArrayExpression'],
    ['-: parentPath.parentPath -> !CallExpression'],
    ['-: parentPath.parentPath.node.callee -> !Identifier'],
    ['+: parentPath.parentPath.node.callee.name', '=', 'createTypeChecker'],
]);
