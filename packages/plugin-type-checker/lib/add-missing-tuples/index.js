import {operator, types} from 'putout';

const {
    isArrayExpression,
    isIdentifier,
    isCallExpression,
    isStringLiteral,
    arrayExpression,
    stringLiteral,
} = types;

const {
    replaceWith,
    createTypeChecker,
} = operator;

const hasResult = (value) => /^[+-]/.test(value);

const isDsl = createTypeChecker([
    ['-: -> !StringLiteral'],
    ['+: node.value ->', hasResult],
]);

const isGluedTuples = createTypeChecker([
    '-: -> !MemberExpression',
    '+: node.object -> ArrayExpression',
]);

const isSimple = createTypeChecker([
    ['+: -> Identifier'],
    ['+: -> CallExpression'],
    ['-: -> !StringLiteral'],
    ['+: node.value -> !', hasResult],
]);

export const report = (path) => {
    return `Add missing tuple around: ${path}`;
};

export const fix = (path) => {
    const {node} = path;
    
    if (isIdentifier(path) || isCallExpression(path)) {
        replaceWith(path, arrayExpression([
            stringLiteral('+'),
            node,
        ]));
        return;
    }
    
    const {value} = node;
    
    if (isStringLiteral(path) && !/^[+-]/.test(value)) {
        replaceWith(path, arrayExpression([
            stringLiteral(`+: -> ${value}`),
        ]));
        return;
    }
    
    replaceWith(path, arrayExpression([node]));
};

const isMatch = createTypeChecker([
    ['-: parentPath -> !CallExpression'],
    ['-: parentPath.node.callee -> !Identifier'],
    ['+: parentPath.node.callee.name', '=', 'createTypeChecker'],
]);

export const traverse = ({push}) => ({
    ArrayExpression(path) {
        if (!isMatch(path))
            return;
        
        const elements = path.get('elements');
        
        if (isConsistent(elements))
            return;
        
        for (const element of elements) {
            if (!isArrayExpression(element) && !isGluedTuples(element))
                push(element);
        }
    },
});

function isConsistent(elements) {
    const arraysCount = elements.filter(isArrayExpression).length;
    
    if (elements.length === arraysCount)
        return true;
    
    const simplesCount = elements.filter(isSimple).length;
    
    if (elements.length === simplesCount)
        return true;
    
    const dslCount = elements.filter(isDsl).length;
    
    return elements.length === dslCount;
}
