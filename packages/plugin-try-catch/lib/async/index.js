import {operator, types} from 'putout';
import {applyTryCatch} from '../apply-try-catch.js';

const {createTypeChecker} = operator;
const {
    isReturnStatement,
    isThrowStatement,
    isCallExpression,
    isIdentifier,
    isLiteral,
    isTemplateLiteral,
    isExpressionStatement,
    isAssignmentExpression,
} = types;

export const report = () => `Use 'await tryToCatch()' instead of 'await' in 'try-catch' block`;

export const fix = applyTryCatch('tryToCatch');

export const include = () => [
    'TryStatement',
];

const isSafe = createTypeChecker([
    '-: node.finalizer -> +',
    '-: parentPath.scope.bindings.error -> +',
    '-: node.block.body.length -> -',
    '+: node.block.body.0.expression -> AwaitExpression',
]);

export const filter = (path) => {
    if (!isSafe(path))
        return false;
    
    const {block, handler} = path.node;
    const {argument} = block.body[0].expression;
    
    if (!isCallExpression(argument))
        return false;
    
    const [, ...rest] = block.body;
    
    if (!rest.length)
        return true;
    
    for (const statement of rest) {
        if (!isCannotThrow(path.scope, statement))
            return false;
    }
    
    const last = handler.body.body.at(-1);
    
    return isReturnStatement(last) || isThrowStatement(last);
};

function isSafeValue(scope, node) {
    if (!node)
        return true;
    
    if (isIdentifier(node))
        return scope.hasBinding(node.name, true);
    
    if (isTemplateLiteral(node))
        return !node.expressions.length;
    
    return isLiteral(node);
}

function isCannotThrow(scope, node) {
    if (isReturnStatement(node))
        return isSafeValue(scope, node.argument);
    
    if (!isExpressionStatement(node) || !isAssignmentExpression(node.expression))
        return false;
    
    const {
        operator,
        left,
        right,
    } = node.expression;
    
    if (operator !== '=' || !isIdentifier(left))
        return false;
    
    const binding = scope.getBinding(left.name);
    
    if (!binding || binding.kind === 'const')
        return false;
    
    return isSafeValue(scope, right);
}
