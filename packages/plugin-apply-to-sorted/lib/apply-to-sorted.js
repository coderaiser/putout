import {types, operator} from 'putout';

const isNotRemoved = (node) => (a) => compare(node, a);

const {
    isIdentifier,
    isCallExpression,
    isNewExpression,
} = types;

const {compare, getBinding} = operator;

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
    
    if (isNewExpression(init))
        return false;
    
    if (isCallExpression(init))
        return !isIterator(init);
    
    return true;
}

const isObjectArray = (node) => {
    for (const a of OBJECT_ARRAYS) {
        if (compare(node, a))
            return true;
    }
    
    return false;
};

const isIterator = (node) => !isObjectArray(node) && ITERATORS.some(isNotRemoved(node));
