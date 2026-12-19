import {operator, types} from 'putout';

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
    
    return path.get('properties').map((property) => property.get('value'));
};

export const getRequirements = (root) => {
    const lists = [
        getPath(root, ['project', 'dependencies']),
        ...getValues(getPath(root, ['dependency-groups'])),
    ];
    
    return lists
        .filter(isArrayExpression)
        .flatMap((list) => list.get('elements'))
        .filter(isStringLiteral);
};
