import {types, operator} from 'putout';

const {
    isIdentifier,
    isCallExpression,
    isNewExpression,
    isTSStringKeyword,
} = types;

const {
    compare,
    getBinding,
    createTypeChecker,
} = operator;

const ITERABLES = [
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

export const report = () => `Use 'toReversed()' instead of '...reverse()'`;

export const replace = () => ({
    '[...__a].reverse()': ({__a}, path) => {
        if (isArray(__a, path))
            return '__a.toReversed()';
        
        return 'Array.from(__a).toReversed()';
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
    
    if (isTSStringKeyword(binding?.identifier.typeAnnotation?.typeAnnotation))
        return false;
    
    const init = binding?.path.node.init;
    
    if (isString(init) || isNewExpression(init))
        return false;
    
    if (isCallExpression(init))
        return !isIterable(init);
    
    return true;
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
const isIterable = (node) => !isObjectArray(node) && isMatch(node, ITERABLES);

function isMatch(node, templates) {
    for (const template of templates) {
        if (compare(node, template))
            return true;
    }
    
    return false;
}
