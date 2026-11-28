import {types, operator} from 'putout';

const {
    objectExpression,
    isObjectProperty,
    isIdentifier,
    objectProperty,
} = types;

const {extract, replaceWith} = operator;

const COMPUTED = false;
const SHORTHAND = true;

export const report = () => `Convert 'plugins' array to object`;

export const fix = (path) => {
    const {elements} = path.node;
    const properties = [];
    
    for (const element of elements) {
        properties.push(objectProperty(element, element, COMPUTED, SHORTHAND));
    }
    
    replaceWith(path, objectExpression(properties));
};

export const include = () => [
    'ArrayExpression',
];
export const filter = (path) => {
    if (!isObjectProperty(path.parentPath))
        return false;
    
    const keyPath = path.parentPath.get('key');
    const name = extract(keyPath);
    
    if (name !== 'plugins')
        return false;
    
    const {elements} = path.node;
    
    for (const element of elements) {
        if (!isIdentifier(element))
            return false;
    }
    
    return true;
};
