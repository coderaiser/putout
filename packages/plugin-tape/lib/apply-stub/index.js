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

export const report = () => `Use 'stub()' instead of creating a function`;

export const match = () => ({
    'async () => __a': (vars, path) => {
        const bodyPath = path.get('body');
        return isMatch(bodyPath);
    },
});

export const replace = () => ({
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
