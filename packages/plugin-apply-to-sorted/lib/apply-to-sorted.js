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
    if (isCallExpression(node))
        return isObjectArray(node);
    
    if (isNewExpression(node))
        return false;
    
    if (!isIdentifier(node))
        return true;
    
    const init = getBinding(path, node.name)?.path.node.init;
    
    return !isNotArrayInit(init);
}

const isObjectArray = (node) => isMatch(node, OBJECT_ARRAYS);
const isIterator = (node) => isMatch(node, ITERATORS);

const isNotArrayInit = createTypeChecker([
    ['+: -> NewExpression'],
    ['-: -> !CallExpression'],
    ['-', isObjectArray],
    ['+', isIterator],
]);

function isMatch(node, templates) {
    for (const template of templates) {
        if (compare(node, template))
            return true;
    }
    
    return false;
}
