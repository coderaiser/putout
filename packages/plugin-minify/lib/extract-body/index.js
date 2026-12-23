import {types, operator} from 'putout';

const {
    isReturnStatement,
    isFunction,
} = types;

const {
    replaceWith,
    createTypeChecker,
} = operator;

export const report = () => `Avoid blocks with one statement`;

export const fix = (path) => {
    const {parentPath} = path;
    const [first] = path.node.body;
    
    if (parentPath.isArrowFunctionExpression())
        return replaceWith(path, parseExpression(first));
    
    replaceWith(path, first);
};

export const include = () => [
    'BlockStatement',
];

export const filter = createTypeChecker([
    ['-: node.body.length', '!=', 1],
    ['-: parentPath -> TryStatement'],
    ['-: parentPath -> CatchClause'],
    ['+: parentPath -> !', isFunction],
    ['-: parentPath -> !ArrowFunctionExpression'],
    ['+: node.body.0 -> ExpressionStatement'],
    ['+: node.body.0 -> ReturnStatement'],
]);

function parseExpression(node) {
    if (isReturnStatement(node))
        return node.argument;
    
    return node.expression;
}
