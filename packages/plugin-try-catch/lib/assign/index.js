import {types, operator} from 'putout';

const {
    arrayPattern,
    arrowFunctionExpression,
    awaitExpression,
    blockStatement,
    callExpression,
    identifier,
    ifStatement,
    isMemberExpression,
    variableDeclaration,
    variableDeclarator,
} = types;

const {
    compare,
    remove,
    replaceWithMultiple,
    getBinding,
} = operator;

export const report = () => `Use 'const [error, result] = await tryToCatch()' instead of assignment in 'try-catch' block`;

export const include = () => [
    'TryStatement',
];

export const filter = (path) => {
    const {
        block,
        handler,
        finalizer,
    } = path.node;
    
    if (!handler || block.body.length !== 1)
        return false;
    
    const [statement] = block.body;
    
    if (!compare(statement, '__a = await __b(__args)'))
        return false;
    
    const {name} = statement.expression.left;
    
    if (!name)
        return false;
    
    const previous = path.getPrevSibling();
    
    if (!compare(previous, 'let __a') || previous.node.declarations[0].id.name !== name)
        return false;
    
    if (getBinding(path, name).constantViolations.length !== 1)
        return false;
    
    if (isUsed(path.get('handler'), name))
        return false;
    
    if (!finalizer)
        return true;
    
    for (const {expression} of finalizer.body) {
        if (!isSkippedWithout(expression, name))
            return false;
    }
    
    return true;
};

export const fix = (path) => {
    const {
        block,
        handler,
        finalizer,
    } = path.node;
    
    const {left, right} = block.body[0].expression;
    const call = right.argument;
    
    const args = isMemberExpression(call.callee)
        ? [
            arrowFunctionExpression([], call),
        ]
        : [call.callee, ...call.arguments];
    
    const {body} = handler.body;
    const error = body.length ? handler.param || path.scope.generateUidIdentifier('error') : null;
    
    if (error && !handler.param && !path.scope.hasBinding('error'))
        error.name = 'error';
    
    if (error)
        delete error.typeAnnotation;
    
    const declaration = variableDeclaration('const', [
        variableDeclarator(
            arrayPattern([error, identifier(left.name)]),
            awaitExpression(callExpression(identifier('tryToCatch'), args)),
        ),
    ]);
    
    const check = error
        ? [
            ifStatement(error, blockStatement(body)),
        ]
        : [];
    
    const after = finalizer ? finalizer.body : [];
    
    remove(path.getPrevSibling());
    replaceWithMultiple(path, [declaration, ...check, ...after]);
};

function isUsed(path, name) {
    let used = false;
    
    path.traverse({
        Identifier(current) {
            if (current.node.name === name)
                used = true;
        },
    });
    
    return used;
}

function isSkippedWithout(node, name) {
    if (!node)
        return false;
    
    if (node.optional && node.object && node.object.name === name)
        return true;
    
    return isSkippedWithout(node.object || node.callee, name);
}
