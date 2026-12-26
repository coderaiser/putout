import {operator, types} from 'putout';

const {
    createTypeChecker,
    getBinding,
} = operator;

const {
    isIdentifier,
    isMemberExpression,
} = types;

const ARRAY_METHODS = [
    'map',
    'filter',
    'split',
    'from',
    'keys',
    'values',
];

const isArrayMethod = ({callee}) => isMemberExpression(callee) && ARRAY_METHODS.includes(callee.property.name);

const isArray = createTypeChecker([
    ['-: -> -'],
    ['+', 'ArrayExpression'],
    ['-: -> !CallExpression'],
    ['+', isArrayMethod],
]);

const isNotPattern = createTypeChecker([
    ['+', 'NumericLiteral'],
    ['+', 'BooleanLiteral'],
    ['+', 'NullLiteral'],
    ['+', 'ObjectExpression'],
    ['+', 'ArrayExpression'],
]);

const getValue = (node, path) => {
    if (!isIdentifier(node))
        return node;
    
    const binding = getBinding(path, node.name);
    
    if (!binding)
        return null;
    
    return binding.path.node.init;
};

const isString = ({__a, __b}, path) => {
    if (isNotPattern(__b))
        return false;
    
    return !isArray(getValue(__a, path));
};

export const report = () => `Use 't.match()' instead of 't.ok()'`;

export const exclude = () => [
    't.ok(keys(__a).includes(__b))',
];

export const match = () => ({
    't.ok(__a.includes(__b))': isString,
    't.ok(__a.includes(__b), __c)': isString,
});

export const replace = () => ({
    't.ok(__a.includes(__b))': 't.match(__a, __b)',
    't.ok(__a.includes(__b), __c)': 't.match(__a, __b, __c)',
    't.ok(__a.test(__b))': 't.match(__b, __a)',
    't.ok(__a.test(__b), __c)': 't.match(__b, __a, __c)',
});
