import {
    template,
    types,
    operator,
} from 'putout';

const {
    isUnaryExpression,
    isArrayExpression,
    isObjectExpression,
    isIdentifier,
    isThrowStatement,
    isBlockStatement,
    isObjectProperty,
} = types;

const {createTypeChecker} = operator;

const REJECTS = template('stub().rejects(A)');

const isThrow = ({node}) => isUnaryExpression(node, {
    operator: 'throw',
});

const isConstantNode = createTypeChecker([
    ['+', 'NumericLiteral'],
    ['+', 'StringLiteral'],
    ['+', 'BooleanLiteral'],
    ['+', 'NullLiteral'],
    ['+', isUndefinedIdentifier],
    ['+', isConstantArray],
    ['+', isConstantObject],
]);

const isMatch = createTypeChecker([
    ['+', isThrow],
    ['+: node', isConstantNode],
    ['-: -> !BlockStatement'],
    ['+: node.body.length -> -'],
    ['+: node.body.0 -> ThrowStatement'],
]);

const isTestCall = createTypeChecker([
    ['-: -> !CallExpression'],
    ['+: node.callee ->', isTestCallee],
]);

const isStubDeclaration = createTypeChecker([
    ['-: node.body.body.length -> +'],
    ['-: node.body.directives.length -> +'],
    ['-', isReferencedBefore],
    ['+', isInsideTest],
]);

export const report = () => `Use 'stub()' instead of creating a function`;

export const match = () => ({
    'async () => __a': (vars, path) => {
        const bodyPath = path.get('body');
        return isMatch(bodyPath);
    },
    'function __a() {}': (vars, path) => isStubDeclaration(path),
});

export const replace = () => ({
    'function __a() {}': 'const __a = stub()',
    'async () => __a': ({__a}) => {
        if (isUnaryExpression(__a, {operator: 'throw'}))
            return REJECTS({
                A: __a.argument,
            });
        
        if (isBlockStatement(__a) && !__a.body.length)
            return 'stub().resolves()';
        
        if (isBlockStatement(__a) && isThrowStatement(__a.body[0]))
            return REJECTS({
                A: __a.body[0].argument,
            });
        
        return 'stub().resolves(__a)';
    },
});

function isTestCallee(callee) {
    const {name = ''} = callee.object || callee;
    
    return name.startsWith('test');
}

function isInsideTest(path) {
    return Boolean(path.findParent(isTestCall));
}

function isReferencedBefore({node, scope}) {
    const {referencePaths} = scope.parent.getBinding(node.id.name);
    
    return referencePaths.some(isBefore(node));
}

function isBefore(node) {
    return (path) => path.node.start < node.start;
}

function isUndefinedIdentifier(node) {
    return isIdentifier(node, {
        name: 'undefined',
    });
}

function isConstantArray(node) {
    if (!isArrayExpression(node))
        return false;
    
    return node.elements.every(isConstantNode);
}

function isConstantObject(node) {
    if (!isObjectExpression(node))
        return false;
    
    for (const property of node.properties) {
        if (!isObjectProperty(property) || property.computed)
            return false;
        
        if (!isConstantNode(property.value))
            return false;
    }
    
    return true;
}
