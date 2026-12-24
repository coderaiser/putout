import {
    template,
    types,
    operator,
} from 'putout';

const {
    isUnaryExpression,
    isThrowStatement,
    isBlockStatement,
    isVariableDeclarator,
} = types;

const {createTypeChecker} = operator;

const REJECTS = template('stub().rejects(A)');

const isMatch = createTypeChecker([
    ['-: -> CallExpression'],
    ['-: -> AwaitExpression'],
    ['-', isUsedBeforeDeclaration],
    ['+: -> !BlockStatement'],
    ['+: node.body.length -> -'],
    ['+: node.body.0 -> ThrowStatement'],
]);

const isTestCall = createTypeChecker([
    ['-: -> !CallExpression'],
    ['+: node.callee ->', isTestCallee],
]);

const isStubDeclaration = createTypeChecker([
    ['-: node.body.body.length', '!=', 0],
    ['-: node.body.directives.length', '!=', 0],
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

function isUsedBeforeDeclaration(path) {
    const declaratorPath = path.findParent(isVariableDeclarator);
    
    if (!declaratorPath)
        return false;
    
    let used = false;
    
    path.traverse({
        ReferencedIdentifier(identifierPath) {
            const binding = identifierPath.scope.getBinding(identifierPath.node.name);
            
            if (binding && binding.path.node === declaratorPath.node)
                used = true;
        },
    });
    
    return used;
}
