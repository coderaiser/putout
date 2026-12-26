import {types, operator} from 'putout';

const {
    isIdentifier,
    isCallExpression,
    isNewExpression,
} = types;

const {
    compare,
    getBinding,
    createTypeChecker,
} = operator;

const ITERATORS = [
    '__a.values()',
    '__a.keys()',
    '__a.entries()',
    '__a.matchAll(__b)',
    '__a.querySelectorAll(__b)',
];

const OBJECT_ARRAYS = [
    'Object.values(__a)',
    'Object.keys(__a)',
    'Object.entries(__a)',
];

export const report = () => `Use 'toSorted()' instead of '...sort()'`;

export const replace = () => ({
    '[...__a].sort(__b)': ({__a}, path) => {
        if (isArray(__a, path))
            return '__a.toSorted(__b)';
        
        return 'Array.from(__a).toSorted(__b)';
    },
});

function isArray(node, path) {
    if (isJoinedToString(path) || isString(node) || isNewExpression(node))
        return false;
    
    if (isCallExpression(node))
        return isObjectArray(node);
    
    if (!isIdentifier(node))
        return true;
    
    const binding = getBinding(path, node.name);
    
    if (!binding)
        return true;
    
    return !isNotArrayBinding(binding);
}

const isString = createTypeChecker([
    '+: -> StringLiteral',
    '+: -> TemplateLiteral',
]);

const isJoinedToString = ({parentPath}) => {
    if (!parentPath.isMemberExpression())
        return false;
    
    return compare(parentPath.parentPath, `__a.join('')`);
};

const isObjectArray = (node) => isMatch(node, OBJECT_ARRAYS);
const isIterator = (node) => isMatch(node, ITERATORS);

const isNotArrayBinding = createTypeChecker([
    ['+: identifier.typeAnnotation.typeAnnotation -> TSStringKeyword'],
    ['+: path.node.init ->', isString],
    ['+: path.node.init -> NewExpression'],
    ['-: path.node.init -> !CallExpression'],
    ['-: path.node.init ->', isObjectArray],
    ['+: path.node.init ->', isIterator],
]);

function isMatch(node, templates) {
    for (const template of templates) {
        if (compare(node, template))
            return true;
    }
    
    return false;
}
