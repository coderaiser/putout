import {types, operator} from 'putout';

const {
    awaitExpression,
    arrayPattern,
    variableDeclarator,
    variableDeclaration,
    ifStatement,
    identifier,
    arrowFunctionExpression,
    isMemberExpression,
    isIdentifier,
    memberExpression,
    blockStatement,
    callExpression,
} = types;

const {
    compare,
    getBindingPath,
    replaceWithMultiple,
    remove,
} = operator;

export const applyTryCatch = (tryName) => (path) => {
    const expression = parseExpression(path);
    
    const tryArgs = parseTryArgs(expression);
    
    const callNode = callExpression(identifier(tryName), tryArgs);
    
    const {handler} = path.node;
    
    const {param, body} = handler;
    
    if (!param) {
        replaceWithMultiple(path, applyWithoutParam(path, maybeAwait(path, callNode), body.body));
        return;
    }
    
    delete param.typeAnnotation;
    
    const [newParam, ifNode] = parseIfNode(path);
    
    const varNode = variableDeclaration('const', [
        variableDeclarator(arrayPattern([newParam]), maybeAwait(path, callNode)),
    ]);
    
    const bodyOfTry = path.get('block').node.body.slice(1);
    
    replaceWithMultiple(path, [
        varNode,
        ...ifNode,
        ...bodyOfTry,
    ]);
};

function parseTryArgs(expression) {
    const {callee, arguments: args} = expression;
    
    if (!isMemberExpression(callee))
        return [callee, ...args];
    
    const {object, computed} = callee;
    
    if (!isIdentifier(object) || computed)
        return [
            arrowFunctionExpression([], expression),
        ];
    
    const bound = callExpression(memberExpression(callee, identifier('bind')), [object]);
    
    return [bound, ...args];
}

function applyWithoutParam(path, callNode, body) {
    const rest = path.node.block.body.slice(1);
    
    if (!body.length)
        return [callNode, ...rest];
    
    const error = path.scope.hasBinding('error') ? path.scope.generateUidIdentifier('error') : identifier('error');
    
    return [
        variableDeclaration('const', [
            variableDeclarator(arrayPattern([error]), callNode),
        ]),
        ifStatement(error, blockStatement(body)),
        ...rest,
    ];
}

function parseExpression(path) {
    const expressionPath = path.get('block.body.0.expression');
    
    if (expressionPath.isAwaitExpression())
        return expressionPath.node.argument;
    
    return expressionPath.node;
}

function maybeAwait(path, node) {
    const expressionPath = path.get('block.body.0.expression');
    
    if (expressionPath.isAwaitExpression())
        return awaitExpression(node);
    
    return node;
}

function parseIfNode(path) {
    const {handler} = path.node;
    const {param, body} = handler;
    
    const emptyBody = [];
    const {length} = body.body;
    
    if (!length)
        return [param, emptyBody];
    
    const [first] = body.body;
    
    if (length === 1 && compare(first, 'error = e')) {
        const errorBinding = getBindingPath(path, 'error');
        remove(errorBinding);
        
        return [
            identifier('error'),
            emptyBody,
        ];
    }
    
    return [
        param,
        [
            ifStatement(param, body),
        ],
    ];
}
