import {operator, types} from 'putout';

const getElements = (list) => list.get('elements');
const getValue = (property) => property.get('value');

const {
    isArrayExpression,
    isObjectExpression,
    isStringLiteral,
} = types;

const {getProperty} = operator;

export const getPath = (current, keys) => {
    for (const key of keys) {
        const property = getProperty(current, key);
        
        if (!property)
            return null;
        
        current = property.get('value');
    }
    
    return current;
};

const getValues = (path) => {
    if (!isObjectExpression(path))
        return [];
    
    return path.get('properties').map(getValue);
};

export const getRequirements = (root) => {
    const lists = [
        getPath(root, ['project', 'dependencies']),
        ...getValues(getPath(root, ['dependency-groups'])),
    ];
    
    return lists
        .filter(isArrayExpression)
        .flatMap(getElements)
        .filter(isStringLiteral);
};
